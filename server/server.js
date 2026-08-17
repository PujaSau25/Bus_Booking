require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const app = express();

require("./config/db");

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/bookings",bookingRoutes);
const paymentRoutes = require("./routes/paymentRoutes");
app.get("/", (req, res) => {
    res.send("Bus Booking Backend Running");
});
const routeRoutes = require(

    "./routes/routeRoutes"

);
const profileRoutes = require(

    "./routes/profileRoutes"

);
const passengerRoutes = require(

    "./routes/passengerRoutes"

);
const adminRoutes = require("./routes/adminRoutes");
app.use("/api/payments",paymentRoutes);
const PORT = process.env.PORT || 5000;
app.use("/api/routes",routeRoutes);

app.use(

    "/api/profile",

    profileRoutes

);
app.use(

    "/api/passengers",

    passengerRoutes

);
app.use(

    "/api/admin",

    adminRoutes

);
app.use("/api/auth", authRoutes);
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});