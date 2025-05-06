import axios from "axios";
import Constants from "expo-constants";

const GEOAPIFY_API_KEY = Constants.expoConfig!.extra!.geoapifyApiKey;

export const fetchNearbyCinemas = async (latitude: number, longitude: number) => {
    const url = `https://api.geoapify.com/v2/places?categories=entertainment.cinema&filter=circle:${longitude},${latitude},5000&limit=10&apiKey=${GEOAPIFY_API_KEY}`;
    try {
        const response = await axios.get(url);
        return response.data.features;
    } catch (error) {
        console.error("Error fetching nearby cinemas", error);
        throw error;
    }
};