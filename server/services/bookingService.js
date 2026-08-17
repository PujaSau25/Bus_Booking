import axios from "axios";

const API_URL = "http://localhost:5000/api/bookings";

export const getBookedSeats = async (

    scheduleId

) => {

    return axios.get(

        `${API_URL}/${scheduleId}`

    );

};

export const bookSeat = async (

    bookingData

) => {

    return axios.post(

        `${API_URL}/book`,

        bookingData

    );

};