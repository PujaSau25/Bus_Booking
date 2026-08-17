const db = require("../config/db");

exports.searchBuses = (req, res) => {

    const {

        origin,

        destination,

        date,

        bus_type,

        minFare,

        maxFare

    } = req.query;

    // Step 1: Check whether the route exists

    const routeSql = `

        SELECT *

        FROM routes

        WHERE LOWER(origin) = LOWER(?)

        AND LOWER(destination) = LOWER(?)

    `;

    db.query(

        routeSql,

        [

            origin,

            destination

        ],

        (routeErr, routeResult) => {

            if (routeErr) {

                return res.status(500).json({

                    success: false,

                    message: "Database Error",

                    error: routeErr.sqlMessage

                });

            }

            if (routeResult.length === 0) {

                return res.status(404).json({

                    success: false,

                    message: "This route is not available."

                });

            }

            // Step 2: Search buses

            const sql = `

                SELECT

                    s.schedule_id,

                    b.bus_no,

                    b.operator_name,

                    b.bus_type,

                    r.origin,

                    r.destination,

                    r.fare,

                    s.departure_date,

                    s.departure_time,

                    s.arrival_time,

                    s.available_seats

                FROM schedules s

                JOIN buses b

                    ON s.bus_no = b.bus_no

                JOIN routes r

                    ON s.route_id = r.route_id

                WHERE LOWER(r.origin) = LOWER(?)

                AND LOWER(r.destination) = LOWER(?)

                AND s.departure_date = ?

                AND (

                    ? IS NULL

                    OR b.bus_type = ?

                )

                AND (

                    ? IS NULL

                    OR r.fare >= ?

                )

                AND (

                    ? IS NULL

                    OR r.fare <= ?

                )
                    AND s.departure_date >= CURDATE()

            `;

            db.query(

                sql,

                [

                    origin,

                    destination,

                    date,

                    bus_type || null,

                    bus_type || null,

                    minFare || null,

                    minFare || null,

                    maxFare || null,

                    maxFare || null

                ],

                (err, results) => {

                    if (err) {

                        return res.status(500).json({

                            success: false,

                            message: "Database Error",

                            error: err.sqlMessage

                        });

                    }

                    if (results.length === 0) {

                        let message =

                            "No buses are available for the selected date.";

                        if (bus_type) {

                            message =

                                `No ${bus_type} buses are available on this route.`;

                        }

                        if (minFare || maxFare) {

                            message =

                                "No buses found in the selected fare range.";

                        }

                        return res.status(404).json({

                            success: false,

                            message

                        });

                    }

                    return res.status(200).json({

                        success: true,

                        buses: results

                    });

                }

            );

        }

    );

};

exports.getFeaturedBuses = (req, res) => {

    const sql = `

        SELECT

            s.schedule_id,

            b.bus_no,

            b.operator_name,

            b.bus_type,

            r.origin,

            r.destination,

            r.fare,

            s.departure_date,

            s.departure_time,

            s.arrival_time,

            s.available_seats

        FROM schedules s

        JOIN buses b

            ON s.bus_no = b.bus_no

        JOIN routes r

            ON s.route_id = r.route_id
        WHERE s.departure_date >= CURDATE()

        ORDER BY s.departure_date

        LIMIT 6

    `;

    db.query(

        sql,

        (err, results) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: "Database Error",

                    error: err.sqlMessage

                });

            }

            return res.status(200).json({

                success: true,

                buses: results

            });

        }

    );

};