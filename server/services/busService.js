import axios from "axios";

const API_URL = "http://localhost:5000/api/buses";

export const getFeaturedBuses = () => {

    return axios.get(

        `${API_URL}/featured`

    );

};