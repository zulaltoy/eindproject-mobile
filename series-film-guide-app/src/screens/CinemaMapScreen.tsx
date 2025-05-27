import { View, Text } from 'react-native';
import React, { useRef } from 'react';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { fetchNearbyCinemas } from '../api/geoapify';
import { useQuery } from '@tanstack/react-query';
import { Cinema } from '../navigation/types';
import { useLanguage } from '../context/languageContext';

const CinemaMapScreen = () => {
  const { language } = useLanguage();
  const { location, loading, error } = useCurrentLocation();
  const mapRef = useRef<MapView>(null);

  const { data: cinemas, isLoading } = useQuery<Cinema[]>({
    queryKey: ['cinemas', location],
    queryFn: () => {
      if (!location)
        throw new Error(
          language === 'en'
            ? 'Location is not available yet'
            : 'Konum henüz mevcut değil'
        );
      return fetchNearbyCinemas(
        location.coords.latitude,
        location.coords.longitude
      );
    },
    enabled: !!location, 
  });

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
        <Text>{language === "en" ? "Error fetching location or cinemas:" 
        : "Sinemalara veya konuma erisirken hata oldu :" } {error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        provider={PROVIDER_GOOGLE}
        showsUserLocation
        showsMyLocationButton
        initialRegion={{
          latitude: 51.05, // Gent merkez
          longitude: 3.7304,
          latitudeDelta: 0.45,
          longitudeDelta: 0.5,
        }}
        onUserLocationChange={(event) => {
          const { coordinate } = event.nativeEvent;
          if (coordinate) {
            mapRef.current?.animateToRegion({
              latitude: coordinate.latitude,
              longitude: coordinate.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            });
          }
        }}
      >
        {cinemas?.map((cinema) => {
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
    </View>
  );
};

export default CinemaMapScreen;
