const db = require("../config/db");

exports.getRoutes = (

    req,

    res

) => {

    const sql = `

        SELECT *

        FROM routes

        ORDER BY route_id DESC

    `;

    db.query(

        sql,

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

exports.addRoute = (

    req,

    res

) => {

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

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.status(201).json({

                success: true,

                routeId: result.insertId

            });

        }

    );

};