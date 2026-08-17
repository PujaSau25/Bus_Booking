const db = require("../config/db");

const User = {

    findByEmail(email, callback) {

        const sql = `
            SELECT *
            FROM users
            WHERE email = ?
        `;

        db.query(sql, [email], callback);

    },

    create(user, callback) {

        const sql = `
            INSERT INTO users
            (
                full_name,
                email,
                phone,
                password,
                role
            )
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(

            sql,

            [
                user.full_name,
                user.email,
                user.phone,
                user.password,
                user.role
            ],

            callback

        );

    }

};

module.exports = User;