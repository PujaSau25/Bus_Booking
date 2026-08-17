const db = require("../config/db");

exports.addPassenger = (req, res) => {

    const {

        user_id,
        full_name,
        gender,
        age,
        phone,
        email

    } = req.body;

    const sql = `

        INSERT INTO passengers
        (
            user_id,
            full_name,
            gender,
            age,
            phone,
            email
        )
        VALUES (?, ?, ?, ?, ?, ?)

    `;

    db.query(

        sql,

        [

            user_id,
            full_name,
            gender,
            age,
            phone,
            email

        ],

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false,
                    message: "Passenger creation failed"

                });

            }

            res.status(201).json({

                success: true,
                passenger_id: result.insertId

            });

        }

    );

};