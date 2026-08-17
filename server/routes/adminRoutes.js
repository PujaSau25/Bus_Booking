const express = require("express");

const router = express.Router();

const adminController = require("../controllers/adminController");

router.post(

    "/bus",

    adminController.addBus

);
router.get(

    "/dashboard",

    adminController.getDashboardStats

);
router.get("/bus", adminController.getAllBuses);
router.delete("/bus/:bus_no", adminController.deleteBus);
router.get("/schedules", adminController.getAllSchedules);

router.post("/schedules", adminController.addSchedule);

router.delete("/schedules/:schedule_id", adminController.deleteSchedule);
router.get("/users", adminController.getAllUsers);
router.get("/bookings", adminController.getAllBookings);


module.exports = router;