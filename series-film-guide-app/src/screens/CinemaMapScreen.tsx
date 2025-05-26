import { View, Text } from 'react-native';
import React, { useEffect, useRef } from 'react';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { fetchNearbyCinemas } from '../api/geoapify';
import { useQuery } from '@tanstack/react-query';
import { Cinema } from '../navigation/types';
import { useLanguage } from '../context/languageContext';

const CinemaMapScreen = () => {
  const {language } = useLanguage();
  const { liveLocation,location, loading, error } = useCurrentLocation();

  const mapRef = useRef<MapView>(null);

  const currentLoc = liveLocation ?? location;

  

  const { data: cinemas, isLoading } = useQuery<Cinema[]>({
    queryKey: ['cinemas', location],
    queryFn: () => {

      if (!location) throw new Error(language === "en" ? "Location is not available yet" : "Konum henüz mevcut değil");

      return fetchNearbyCinemas(location.coords.latitude, location.coords.longitude);
    }
  });

  useEffect(() => {
   
    if (currentLoc) {
      mapRef.current?.animateToRegion({
        latitude: currentLoc.coords.latitude,
        longitude: currentLoc.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, [currentLoc]);

  console.log('Current Location:', currentLoc);


  if (isLoading || loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading location and cinemas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error fetching location or cinemas: {error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {currentLoc && cinemas && (
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          showsUserLocation
          showsMyLocationButton
          provider={PROVIDER_GOOGLE}
          initialRegion={{
            // latitude: currentLoc.coords.latitude,
            // longitude: currentLoc.coords.longitude,
            // latitudeDelta: 0.01,
            // longitudeDelta: 0.01,
            
              latitude: 51.05,
              latitudeDelta: 0.45,
              longitude: 3.7304,
              longitudeDelta: 0.5,
          }}
        >
          {cinemas.map((cinema) => {
            const [lng, lat] = cinema.geometry.coordinates;
            return (
              <Marker
                key={cinema.properties.place_id}
                coordinate={{ latitude: lat, longitude: lng }}
                title={cinema.properties.name}
                pinColor="red"
              />
            );
          })}
        </MapView>
      )}
    </View>
  );
};

export default CinemaMapScreen;
