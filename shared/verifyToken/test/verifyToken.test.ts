import { test, before } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express";
import { verifyToken, requireRole, AuthRequest } from "../src/index";

const SECRET = "test-jwt-secret-that-is-long-enough-123";

before(() => {
  process.env.JWT_SECRET = SECRET;
});

function mockRes() {
  const res = { statusCode: 200, body: undefined as unknown };
  const api = {
    status(code: number) { res.statusCode = code; return api; },
    json(body: unknown) { res.body = body; return api; },
  };
  return { res, api: api as unknown as Response };
}

function reqWith(header?: string): Request {
  return { headers: header ? { authorization: header } : {} } as Request;
}

test("a valid bearer token attaches the user and calls next", () => {
  const token = jwt.sign({ sub: "user-1", role: "student" }, SECRET, { expiresIn: "15m" });
  const req = reqWith(`Bearer ${token}`);
  const { api } = mockRes();
  let called = false;
  verifyToken(req, api, () => { called = true; });
  assert.equal(called, true);
  assert.equal((req as AuthRequest).user.sub, "user-1");
});

test("a missing header is rejected with 401", () => {
  const { res, api } = mockRes();
  verifyToken(reqWith(), api, () => assert.fail("next should not run"));
  assert.equal(res.statusCode, 401);
});

test("a token signed with another secret is rejected", () => {
  const token = jwt.sign({ sub: "user-1", role: "student" }, "wrong-secret-wrong-secret-wrong");
  const { res, api } = mockRes();
  verifyToken(reqWith(`Bearer ${token}`), api, () => assert.fail("next should not run"));
  assert.equal(res.statusCode, 401);
});

test("an expired token is rejected", () => {
  const token = jwt.sign({ sub: "user-1", role: "student", exp: Math.floor(Date.now() / 1000) - 60 }, SECRET);
  const { res, api } = mockRes();
  verifyToken(reqWith(`Bearer ${token}`), api, () => assert.fail("next should not run"));
  assert.equal(res.statusCode, 401);
});

test("requireRole lets allowed roles through and blocks others", () => {
  const guard = requireRole("admin");
  const admin = { user: { sub: "a", role: "admin" } } as unknown as Request;
  const student = { user: { sub: "s", role: "student" } } as unknown as Request;

  let passed = false;
  guard(admin, mockRes().api, () => { passed = true; });
  assert.equal(passed, true);

  const { res, api } = mockRes();
  guard(student, api, () => assert.fail("next should not run"));
  assert.equal(res.statusCode, 403);
});
