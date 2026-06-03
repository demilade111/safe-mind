import { Request, Response } from "express";
import { AuthRequest } from "@safe-mind/verify-token";
import { AppError } from "../errors/AppError";
import { createBookingSchema, updateBookingSchema } from "../validators/booking.validator";
import * as bookingService from "../services/booking.service";

export async function createBooking(req: Request, res: Response) {
  const result = createBookingSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
  }

  try {
    const { sub } = (req as AuthRequest).user;
    const { counselorId } = req.params;
    const booking = await bookingService.createBooking(sub, counselorId, result.data);
    return res.status(201).json(booking);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[booking-service] createBooking error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function getBookings(req: Request, res: Response) {
  try {
    const { sub } = (req as AuthRequest).user;
    const result = await bookingService.getBookings(sub);
    return res.status(200).json(result);
  } catch (err) {
    console.error("[booking-service] getBookings error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateBooking(req: Request, res: Response) {
  const result = updateBookingSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
  }

  try {
    const { sub } = (req as AuthRequest).user;
    const { bookingId } = req.params;
    const booking = await bookingService.updateBooking(bookingId, sub, result.data);
    return res.status(200).json(booking);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[booking-service] updateBooking error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteBooking(req: Request, res: Response) {
  try {
    const { sub } = (req as AuthRequest).user;
    const { bookingId } = req.params;
    await bookingService.deleteBooking(bookingId, sub);
    return res.status(204).send();
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    console.error("[booking-service] deleteBooking error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
