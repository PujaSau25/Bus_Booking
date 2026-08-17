const db = require("../config/db");

exports.makePayment = (req, res) => {

    const {

        booking_id,

        amount,

        payment_mode

    } = req.body;

    const sql = `

        INSERT INTO payments

        (

            booking_id,

            amount,

            payment_mode,

            payment_status

        )

        VALUES (?, ?, ?, 'Success')

    `;

    db.query(

        sql,

        [

            booking_id,

            amount,

            payment_mode

        ],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    success: false,

                    message: "Payment Failed"

                });

            }

            res.status(201).json({

                success: true,

                payment_id: result.insertId,

                message: "Payment Successful"

            });

        }

    );

};