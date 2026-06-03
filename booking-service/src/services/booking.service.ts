import { eq, or, sql } from "drizzle-orm";
import { db } from "../db";
import { bookings } from "../db/schema";
import { AppError } from "../errors/AppError";
import { CreateBookingInput, UpdateBookingInput } from "../validators/booking.validator";

async function validateCounselor(counselorId: string): Promise<void> {
  const result = await db.execute(
    sql`SELECT id FROM profiles WHERE user_id = ${counselorId} AND role = 'counselor' LIMIT 1`
  );

  if (result.rows.length === 0) {
    throw new AppError("Counselor not found.", 404);
  }
}

export async function createBooking(
  studentId: string,
  counselorId: string,
  data: CreateBookingInput
): Promise<typeof bookings.$inferSelect> {
  await validateCounselor(counselorId);

  const [booking] = await db
    .insert(bookings)
    .values({
      studentId,
      counselorId,
      scheduledAt: new Date(data.scheduledAt),
    })
    .returning();

  return booking;
}

export async function getBookings(
  userId: string
): Promise<(typeof bookings.$inferSelect)[]> {
  return db
    .select()
    .from(bookings)
    .where(or(eq(bookings.studentId, userId), eq(bookings.counselorId, userId)));
}

export async function updateBooking(
  bookingId: string,
  userId: string,
  data: UpdateBookingInput
): Promise<typeof bookings.$inferSelect> {
  const [existing] = await db
    .select()
    .from(bookings)
    .where(eq(bookings.id, bookingId))
    .limit(1);

  if (!existing) {
    throw new AppError("Booking not found.", 404);
  }

  if (existing.counselorId !== userId && existing.studentId !== userId) {
    throw new AppError("Not authorised to update this booking.", 403);
  }

  const [updated] = await db
    .update(bookings)
    .set({ status: data.status, updatedAt: new Date() })
    .where(eq(bookings.id, bookingId))
    .returning();

  return updated;
}

export async function deleteBooking(
  bookingId: string,
  studentId: string
): Promise<void> {
  const [existing] = await db
    .select()
    .from(bookings)
    .where(eq(bookings.id, bookingId))
    .limit(1);

  if (!existing) {
    throw new AppError("Booking not found.", 404);
  }

  if (existing.studentId !== studentId) {
    throw new AppError("Only the student can cancel this booking.", 403);
  }

  await db.delete(bookings).where(eq(bookings.id, bookingId));
}
