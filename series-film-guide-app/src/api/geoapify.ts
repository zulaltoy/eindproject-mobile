import axios from "axios";
import Constants from "expo-constants";

const GEOAPIFY_API_KEY = Constants.expoConfig!.extra!.geoapifyApiKey;

export const fetchNearbyCinemas = async (latitude: number, longitude: number) => {
    const radius= 5000;
    const url = `https://api.geoapify.com/v2/places?categories=entertainment.cinema&filter=circle:${longitude},${latitude},${radius}&limit=20&apiKey=${GEOAPIFY_API_KEY}`;

    try {
        const response = await axios.get(url);
        console.log("Nearby cinemas response:", response.data);
        return response.data.features;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("Error fetching nearby cinemas", error.response ? error.response.data : error.message);
        } else {
            console.error("Error fetching nearby cinemas", error);
        }
        throw error;
    }
};