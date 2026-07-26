import { eq, and, desc } from "drizzle-orm";
import { publishEvent } from "@safe-mind/kafka";
import { db } from "../db";
import { posts, comments, profiles } from "../db/schema";
import * as cache from "./cache.service";
import { ruleCheck } from "./ruleFilter";
import { checkContent } from "./moderation.client";
import { AppError } from "../errors/AppError";

const FEED_TTL = 60;
const COMMENTS_TTL = 120;

function feedKey(country: string): string {
  return `feed:${country}`;
}

function commentsKey(postId: string): string {
  return `comments:${postId}`;
}

function displayNameFor(name: string | null): string {
  return name ?? "Anonymous";
}

export type PostView = {
  id: string;
  content: string;
  imageUrl: string | null;
  country: string;
  createdAt: Date;
  author: string;
  commentCount: number;
  crisisDetected?: boolean;
};

export type CommentView = {
  id: string;
  postId: string;
  content: string;
  createdAt: Date;
  author: string;
  crisisDetected?: boolean;
};

export async function getFeed(country: string): Promise<PostView[]> {
  const cached = await cache.get(feedKey(country));
  if (cached) return JSON.parse(cached) as PostView[];

  const rows = await db
    .select({
      id: posts.id,
      content: posts.content,
      imageUrl: posts.imageUrl,
      country: posts.country,
      createdAt: posts.createdAt,
      displayName: profiles.displayName,
    })
    .from(posts)
    .leftJoin(profiles, eq(profiles.userId, posts.authorId))
    .where(and(eq(posts.country, country), eq(posts.status, "visible")))
    .orderBy(desc(posts.createdAt));

  const counts = await db
    .select({ postId: comments.postId })
    .from(comments);

  const countByPost = new Map<string, number>();
  for (const c of counts) {
    countByPost.set(c.postId, (countByPost.get(c.postId) ?? 0) + 1);
  }

  const view: PostView[] = rows.map((r) => ({
    id: r.id,
    content: r.content,
    imageUrl: r.imageUrl,
    country: r.country,
    createdAt: r.createdAt,
    author: displayNameFor(r.displayName),
    commentCount: countByPost.get(r.id) ?? 0,
  }));

  await cache.set(feedKey(country), JSON.stringify(view), FEED_TTL);
  return view;
}

export async function createPost(
  authorId: string,
  country: string,
  content: string,
  imageUrl?: string
): Promise<PostView> {
  const ruleError = ruleCheck(content);
  if (ruleError) throw new AppError(ruleError, 400);

  const [post] = await db
    .insert(posts)
    .values({ authorId, country, content, imageUrl })
    .returning();

  const moderation = await checkContent("post", post.id, authorId, content);

  if (moderation.action === "auto_hidden") {
    await db.update(posts).set({ status: "hidden" }).where(eq(posts.id, post.id));
  } else if (moderation.crisisDetected) {
    await db.update(posts).set({ crisisDetected: true }).where(eq(posts.id, post.id));
  }

  const [profile] = await db
    .select({ displayName: profiles.displayName })
    .from(profiles)
    .where(eq(profiles.userId, authorId))
    .limit(1);

  await cache.del(feedKey(country));

  await publishEvent("safemind.posts", {
    postId: post.id,
    createdAt: post.createdAt,
  });

  return {
    id: post.id,
    content: post.content,
    imageUrl: post.imageUrl,
    country: post.country,
    createdAt: post.createdAt,
    author: displayNameFor(profile?.displayName ?? null),
    commentCount: 0,
    crisisDetected: moderation.crisisDetected,
  };
}

export async function getComments(postId: string): Promise<CommentView[]> {
  const cached = await cache.get(commentsKey(postId));
  if (cached) return JSON.parse(cached) as CommentView[];

  const rows = await db
    .select({
      id: comments.id,
      postId: comments.postId,
      content: comments.content,
      createdAt: comments.createdAt,
      displayName: profiles.displayName,
    })
    .from(comments)
    .leftJoin(profiles, eq(profiles.userId, comments.authorId))
    .where(and(eq(comments.postId, postId), eq(comments.status, "visible")))
    .orderBy(comments.createdAt);

  const view: CommentView[] = rows.map((r) => ({
    id: r.id,
    postId: r.postId,
    content: r.content,
    createdAt: r.createdAt,
    author: displayNameFor(r.displayName),
  }));

  await cache.set(commentsKey(postId), JSON.stringify(view), COMMENTS_TTL);
  return view;
}

export async function createComment(
  postId: string,
  authorId: string,
  content: string
): Promise<CommentView> {
  const [post] = await db
    .select({ id: posts.id, country: posts.country })
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);

  if (!post) throw new AppError("Post not found", 404);

  const ruleError = ruleCheck(content);
  if (ruleError) throw new AppError(ruleError, 400);

  const [comment] = await db
    .insert(comments)
    .values({ postId, authorId, content })
    .returning();

  const moderation = await checkContent("comment", comment.id, authorId, content);

  if (moderation.action === "auto_hidden") {
    await db.update(comments).set({ status: "hidden" }).where(eq(comments.id, comment.id));
  }

  const [profile] = await db
    .select({ displayName: profiles.displayName })
    .from(profiles)
    .where(eq(profiles.userId, authorId))
    .limit(1);

  await cache.del(commentsKey(postId));
  await cache.del(feedKey(post.country));

  return {
    id: comment.id,
    postId: comment.postId,
    content: comment.content,
    createdAt: comment.createdAt,
    author: displayNameFor(profile?.displayName ?? null),
    crisisDetected: moderation.crisisDetected,
  };
}
