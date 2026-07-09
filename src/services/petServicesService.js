import axios from "axios"

export const getPetServices = async () => {
    const petServices = await axios.get('/petServices.json');

    return petServices.data;
}