const nodemailer = require(

    "nodemailer"

);

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASSWORD

    }

});

exports.sendTicket = async (

    email,

    ticket

) => {

    await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to: email,

        subject: "Bus Ticket Confirmation",

        html: `

            <h2>Booking Successful</h2>

            <p>

                Booking ID:

                ${ticket.booking_id}

            </p>

            <p>

                Seat:

                ${ticket.seat_number}

            </p>

            <p>

                Route:

                ${ticket.origin}

                →

                ${ticket.destination}

            </p>

        `

    });

};