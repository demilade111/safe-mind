import { Router } from "express";
import { verifyToken } from "@safe-mind/verify-token";
import {
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
} from "../controllers/booking.controller";

const router = Router();

router.post("/:counselorId", verifyToken, createBooking);
router.get("/", verifyToken, getBookings);
router.patch("/:bookingId", verifyToken, updateBooking);
router.delete("/:bookingId", verifyToken, deleteBooking);

export default router;
