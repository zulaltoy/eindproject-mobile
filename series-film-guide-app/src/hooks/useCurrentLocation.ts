import { useEffect, useState } from "react";
import * as Location from "expo-location"; 
import { Alert } from "react-native";



export const useCurrentLocation = () => {
 const [location, setLocation] = useState<Location.LocationObject | null>(null);
 const [liveLocation, setLiveLocation] = useState<Location.LocationObject | null>(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        let subscription: Location.LocationSubscription | null = null;

        (async () => {
            try{
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                setError("Permission to access location was denied");
                Alert.alert("Permission Denied", "Location permission is required.");
                setLoading(false);
                return;
            }

            const currentLocation = await Location.getCurrentPositionAsync({});
            setLocation(currentLocation);

            subscription = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.High,
                    timeInterval: 3000,
                    distanceInterval: 4,
                },
                (newLocation) => {
                    setLiveLocation(newLocation);
                }
            );

        }catch(error){
            console.error("Error fetching location", error);
            setError("Error fetching location. Please try again.");
            Alert.alert("Error", "Unable to fetch location. Please try again.");
        }
        finally {
            setLoading(false);
        }
        })();

        return () => {
            subscription?.remove();
        };

    }, []);
    return { liveLocation,location, loading, error };
}