import { useEffect, useState } from "react";
import * as Location from "expo-location"; 
import { Alert } from "react-native";
import { useLanguage } from "../context/languageContext";



export const useCurrentLocation = () => {
 const [location, setLocation] = useState<Location.LocationObject | null>(null);
 const [liveLocation, setLiveLocation] = useState<Location.LocationObject | null>(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState<string | null>(null);
 const {language} = useLanguage(); 

    useEffect(() => {

        let subscription: Location.LocationSubscription | null = null;

        (async () => {
            try{
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                setError(language === "en" ? "Permission to access location was denied" : "Konum erişim izni reddedildi");
                Alert.alert(language === "en" ? "Permission Denied" : "İzin Reddedildi",
                    language === "en" ? "Location permission is required." : "Konum izni gereklidir.");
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
            console.error(language === "en" ? "Error fetching location" : "Konum alinirken hata olustu", error);
            setError(language === "en" ? "Error fetching location " : "Konum alinirken hata olustu");
            Alert.alert(language === "en" ? "Error" : "Hata",
                language==="en" ? "Unable to fetch location. Please try again." : "Konum alinamadi. Lütfen tekrar deneyin.");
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