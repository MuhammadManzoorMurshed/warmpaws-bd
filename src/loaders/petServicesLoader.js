import { getPetServices } from "../services/petServicesService"

export const petServicesLoader = async () => {
    const petServices = await getPetServices();

    if(!petServices || (Array.isArray(petServices) && petServices.length === 0)) {
        throw new Response("Services not found: ", {status: 404});
    }

    return petServices;
}