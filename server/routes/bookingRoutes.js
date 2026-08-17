const express = require("express");

const router = express.Router();

const bookingController = require("../controllers/bookingController");

router.post(
    "/book",
    bookingController.bookSeat
);

router.get(
    "/ticket/:bookingId",
    bookingController.getTicket
);

router.get(
    "/:scheduleId",
    bookingController.getBookedSeats
);
router.put(

    "/cancel/:bookingId",

    bookingController.cancelBooking

);
router.get(

    "/history/:passengerId",

    bookingController.getBookingHistory

);

module.exports = router;