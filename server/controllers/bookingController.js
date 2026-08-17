const db = require("../config/db");

exports.getBookedSeats = (req, res) => {

    const { scheduleId } = req.params;

    const sql = `

        SELECT

            seat_number

        FROM bookings

        WHERE schedule_id = ?

        AND booking_status = 'Booked'

    `;

    db.query(

        sql,

        [scheduleId],

        (err, results) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: "Database Error"

                });

            }

            res.status(200).json({

                success: true,

                seats: results

            });

        }

    );

};

exports.bookSeat = (req, res) => {

    const {

        schedule_id,

        passenger_id,

        seat_number

    } = req.body;

    const checkSeatSql = `

        SELECT *

        FROM bookings

        WHERE schedule_id = ?

        AND seat_number = ?

        AND booking_status = 'Booked'

    `;

    db.query(

        checkSeatSql,

        [

            schedule_id,

            seat_number

        ],

        (err, seatResult) => {

            if (err) {

                return res.status(500).json({

                    message: "Database Error"

                });

            }

            if (seatResult.length > 0) {

                return res.status(400).json({

                    success: false,

                    message: "Seat already booked"

                });

            }

            const insertSql = `

                INSERT INTO bookings

                (

                    schedule_id,

                    passenger_id,

                    seat_number

                )

                VALUES (?, ?, ?)

            `;

            db.query(

                insertSql,

                [

                    schedule_id,

                    passenger_id,

                    seat_number

                ],

                (err, bookingResult) => {

                    if (err) {
                         console.log(err);


                        return res.status(500).json({

                            success: false,

                            message: "Booking failed",
                            error: err.sqlMessage

                        });

                    }

                    const updateSql = `

                        UPDATE schedules

                        SET available_seats = available_seats - 1

                        WHERE schedule_id = ?

                    `;

                    db.query(

                        updateSql,

                        [schedule_id],

                        (err) => {

                            if (err) {

                                return res.status(500).json({

                                    success: false,

                                    message: "Seat update failed"

                                });

                            }

                            res.status(201).json({

                                success: true,

                                booking_id: bookingResult.insertId,

                                message: "Seat booked successfully"

                            });

                        }

                    );

                }

            );

        }

    );

};
exports.getTicket = (req, res) => {
     console.log("GET TICKET CALLED");

    console.log(req.params);

    const { bookingId } = req.params;
    

    const sql = `

        SELECT

            bk.booking_id,

            p.full_name,

            p.phone,

            b.operator_name,

            r.origin,

            r.destination,

            bk.seat_number,

            r.fare,

            s.departure_date,

            s.departure_time

        FROM bookings bk

        JOIN passengers p
        ON bk.passenger_id = p.passenger_id

        JOIN schedules s
        ON bk.schedule_id = s.schedule_id

        JOIN buses b
        ON s.bus_no = b.bus_no

        JOIN routes r
        ON s.route_id = r.route_id

        WHERE bk.booking_id = ?

    `;

    db.query(sql, [bookingId], (err, result) => {

        if (err) {

            return res.status(500).json({

                success: false,

                message: "Database error"

            });

        }

        return res.status(200).json({

            success: true,

            ticket: result[0]

        });

    });

};
exports.cancelBooking = (req, res) => {

    const { bookingId } = req.params;

    const sql = `

        UPDATE bookings

        SET booking_status = 'Cancelled'

        WHERE booking_id = ?

    `;

    db.query(

        sql,

        [bookingId],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                message: "Booking cancelled"

            });

        }

    );

};
exports.getBookingHistory = (req, res) => {

    const { passengerId } = req.params;

    const sql = `

        SELECT

            bk.booking_id,

            r.origin,

            r.destination,

            bk.seat_number,

            bk.booking_status,

            s.departure_date

        FROM bookings bk

        JOIN schedules s

        ON bk.schedule_id = s.schedule_id

        JOIN routes r

        ON s.route_id = r.route_id

        WHERE bk.passenger_id = ?

        ORDER BY bk.booking_date DESC

    `;

    db.query(

        sql,

        [passengerId],

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.status(200).json({

                success: true,

                bookings: result

            });

        }

    );

};