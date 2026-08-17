const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

exports.register = (req, res) => {

    const {

        full_name,
        email,
        phone,
        password

    } = req.body;

    User.findByEmail(email, async (err, result) => {

        if (err) {

            return res.status(500).json({
                message: "Database Error"
            });

        }

        if (result.length > 0) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {

            full_name,

            email,

            phone,

            password: hashedPassword,

            role: "USER"

        };

        User.create(newUser, (err) => {

            if (err) {

                return res.status(500).json({
                    message: "Registration Failed"
                });

            }

            res.status(201).json({

                success: true,

                message: "Registration Successful"

            });

        });

    });

};
exports.login = (req, res) => {

    const {

        email,

        password

    } = req.body;

    if (!email || !password) {

        return res.status(400).json({

            success: false,

            message: "Email and Password are required"

        });

    }

    User.findByEmail(email, async (err, result) => {

        if (err) {

            return res.status(500).json({

                success: false,

                message: "Database Error"

            });

        }

        if (result.length === 0) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email"

            });

        }

        const user = result[0];

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Password"

            });

        }

        const token = jwt.sign(

            {

                id: user.user_id,

                email: user.email,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: process.env.JWT_EXPIRES_IN

            }

        );

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token,

            user: {

                id: user.user_id,

                full_name: user.full_name,

                email: user.email,

                phone: user.phone,

                role: user.role

            }

        });

    });

};