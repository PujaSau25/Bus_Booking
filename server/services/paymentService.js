import axios from "axios";

const API_URL = "http://localhost:5000/api/payments";

export const makePayment = async (

    paymentData

) => {

    return axios.post(

        `${API_URL}/pay`,

        paymentData

    );

};