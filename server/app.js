require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

require("./config/db");

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Online Bus Booking API is running 🚍",
  });
});

// Future Routes
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/buses", require("./routes/busRoutes"));
// app.use("/api/routes", require("./routes/routeRoutes"));
// app.use("/api/schedules", require("./routes/scheduleRoutes"));
// app.use("/api/bookings", require("./routes/bookingRoutes"));

module.exports = app;