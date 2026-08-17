const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

router.get(

    "/profile",

    verifyToken,

    (req, res) => {

        res.json({

            success: true,

            message: "Profile Retrieved Successfully",

            user: req.user

        });

    }

);

module.exports = router;