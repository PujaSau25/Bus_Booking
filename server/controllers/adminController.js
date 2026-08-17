const db = require("../config/db");

exports.addBus = (req, res) => {

    const {

        bus_no,

        operator_name,

        bus_type,

        total_seats

    } = req.body;

    const sql = `

        INSERT INTO buses

        VALUES (?, ?, ?, ?)

    `;

    db.query(

        sql,

        [

            bus_no,

            operator_name,

            bus_type,

            total_seats

        ],

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.status(201).json({

                success: true,

                message: "Bus Added"

            });

        }

    );

};

exports.getDashboardStats = (req, res) => {

    const sql = `
        SELECT
            (SELECT COUNT(*) FROM users) AS totalUsers,

            (SELECT COUNT(*) FROM bookings
             WHERE booking_status = 'Booked') AS totalBookings,

            (SELECT IFNULL(SUM(amount), 0)
             FROM payments
             WHERE payment_status = 'Success') AS totalRevenue
    `;

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({

                success: false,
                message: "Database Error"

            });

        }

        return res.status(200).json({

            success: true,
            stats: results[0]

        });

    });

};


// =========================
// BUSES
// =========================

exports.getAllBuses = (req, res) => {

    const sql = "SELECT * FROM buses";

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({

                success: false

            });

        }

        res.json({

            success: true,

            buses: result

        });

    });

};

exports.deleteBus = (req, res) => {

    const sql = `

        DELETE FROM buses

        WHERE bus_no = ?

    `;

    db.query(

        sql,

        [

            req.params.bus_no

        ],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                message: "Bus Deleted"

            });

        }

    );

};


// =========================
// ROUTES
// =========================

exports.getAllRoutes = (req, res) => {

    db.query(

        "SELECT * FROM routes",

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                routes: result

            });

        }

    );

};


exports.addRoute = (req, res) => {

    const {

        origin,

        destination,

        distance_km,

        fare

    } = req.body;

    const sql = `

        INSERT INTO routes

        (

            origin,

            destination,

            distance_km,

            fare

        )

        VALUES (?, ?, ?, ?)

    `;

    db.query(

        sql,

        [

            origin,

            destination,

            distance_km,

            fare

        ],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.sqlMessage

                });

            }

            res.json({

                success: true,

                message: "Route Added"

            });

        }

    );

};


exports.deleteRoute = (req, res) => {

    db.query(

        "DELETE FROM routes WHERE route_id = ?",

        [

            req.params.route_id

        ],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                message: "Route Deleted"

            });

        }

    );

};


// =========================
// SCHEDULES
// =========================

exports.getAllSchedules = (req, res) => {

    const sql = `

        SELECT

            s.schedule_id,

            b.bus_no,

            r.origin,

            r.destination,

            s.departure_date,

            s.departure_time,

            s.arrival_time,

            s.available_seats

        FROM schedules s

        JOIN buses b

        ON s.bus_no = b.bus_no

        JOIN routes r

        ON s.route_id = r.route_id

    `;

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({

                success: false

            });

        }

        res.json({

            success: true,

            schedules: result

        });

    });

};


exports.addSchedule = (req, res) => {

    const {

        bus_no,

        route_id,

        departure_date,

        departure_time,

        arrival_time,

        available_seats

    } = req.body;

    const sql = `

        INSERT INTO schedules

        (

            bus_no,

            route_id,

            departure_date,

            departure_time,

            arrival_time,

            available_seats

        )

        VALUES (?, ?, ?, ?, ?, ?)

    `;

    db.query(

        sql,

        [

            bus_no,

            route_id,

            departure_date,

            departure_time,

            arrival_time,

            available_seats

        ],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.sqlMessage

                });

            }

            res.json({

                success: true,

                message: "Schedule Added"

            });

        }

    );

};


exports.deleteSchedule = (req, res) => {

    db.query(

        "DELETE FROM schedules WHERE schedule_id = ?",

        [

            req.params.schedule_id

        ],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                message: "Schedule Deleted"

            });

        }

    );

};


// =========================
// USERS
// =========================

exports.getAllUsers = (req, res) => {

    db.query(

        `

        SELECT

            user_id,

            full_name,

            email,

            phone,

            role

        FROM users

        `,

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                users: result

            });

        }

    );

};


// =========================
// BOOKINGS
// =========================

exports.getAllBookings = (req, res) => {

    const sql = `

        SELECT

            b.booking_id,

            p.full_name,

            r.origin,

            r.destination,

            b.seat_number,

            b.booking_status

        FROM bookings b

        JOIN passengers p

        ON b.passenger_id = p.passenger_id

        JOIN schedules s

        ON b.schedule_id = s.schedule_id

        JOIN routes r

        ON s.route_id = r.route_id

    `;

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({

                success: false

            });

        }

        res.json({

            success: true,

            bookings: result

        });

    });

};