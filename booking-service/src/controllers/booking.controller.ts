import { asyncHandler } from "@safe-mind/http";
import { currentUser } from "@safe-mind/verify-token";
import type { CreateBookingInput, UpdateBookingInput } from "../validators/booking.validator";
import * as bookingService from "../services/booking.service";

export const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(
    currentUser(req).sub,
    req.params.counselorId,
    req.body as CreateBookingInput
  );
  res.status(201).json(booking);
});

export const getBookings = asyncHandler(async (req, res) => {
  const bookings = await bookingService.getBookings(currentUser(req).sub);
  res.json(bookings);
});

export const updateBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.updateBooking(
    req.params.bookingId,
    currentUser(req).sub,
    req.body as UpdateBookingInput
  );
  res.json(booking);
});

export const deleteBooking = asyncHandler(async (req, res) => {
  await bookingService.deleteBooking(req.params.bookingId, currentUser(req).sub);
  res.status(204).send();
});
