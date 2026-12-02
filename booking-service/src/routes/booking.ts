import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import { uuidParams, validate } from "@safe-mind/http";
import {
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
} from "../controllers/booking.controller";
import { createBookingSchema, updateBookingSchema } from "../validators/booking.validator";

const router = Router();

router.get("/", verifyToken, getBookings);
router.post(
  "/:counselorId",
  verifyToken,
  validate({ params: uuidParams("counselorId"), body: createBookingSchema }),
  createBooking
);
router.patch(
  "/:bookingId",
  verifyToken,
  validate({ params: uuidParams("bookingId"), body: updateBookingSchema }),
  updateBooking
);
router.delete("/:bookingId", verifyToken, validate({ params: uuidParams("bookingId") }), deleteBooking);

export default router;
