import { View, Text } from 'react-native';
import React, { useEffect, useRef } from 'react';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { fetchNearbyCinemas } from '../api/geoapifey';
import { useQuery } from '@tanstack/react-query';
import { Cinema } from '../navigation/types';

const CinemaMapScreen = () => {
  const { location, loading, error } = useCurrentLocation();
  const mapRef = useRef<MapView>(null);

  const { data: cinemas, isLoading } = useQuery<Cinema[]>({
    queryKey: ['cinemas', location],
    queryFn: () =>
      fetchNearbyCinemas(location!.coords.latitude, location!.coords.longitude),
    enabled: !!location,
  });

  useEffect(() => {
    if (location) {
      mapRef.current?.animateToRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, [location]);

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
      {location && (
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          showsUserLocation
          provider={PROVIDER_GOOGLE}
          initialRegion={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          {cinemas?.map((cinema: Cinema) => (
            <Marker
              key={cinema.properties.place_id}
              coordinate={{
                latitude: cinema.geometry.coordinates[1],
                longitude: cinema.geometry.coordinates[0],
              }}
              title={cinema.properties.name}
              pinColor="red"
            />
          ))}
        </MapView>
      )}
    </View>
  );
};

export default CinemaMapScreen;
