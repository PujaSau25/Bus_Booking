const db = require("../config/db");

exports.getProfile = (

    req,

    res

) => {

    const userId = req.params.userId;

    const sql = `

        SELECT

            user_id,

            full_name,

            email,

            phone,

            role,

            created_at

        FROM users

        WHERE user_id = ?

    `;

    db.query(

        sql,

        [userId],

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false

                });

            }

            res.json({

                success: true,

                user: result[0]

            });

        }

    );

};