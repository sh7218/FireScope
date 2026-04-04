import { useEffect, useMemo, useRef, useState } from 'react';
import {
  GoogleMap,
  OverlayView,
  useJsApiLoader,
} from '@react-google-maps/api';
import Loader from './Loader';
import LocationInfoBox from './LocationInfoBox';

const containerStyle = {
  width: '100%',
  height: 'calc(100vh - 60px)',
};

const center = {
  lat: 42.3265,
  lng: -122.8756,
};

const libraries = ['marker'];

const Map = ({ eventData = [] }) => {
  const [map, setMap] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const markersRef = useRef([]);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries,
  });

  const wildfireMarkers = useMemo(() => {
    return eventData
      .filter((ev) => ev.categories?.[0]?.id === 8)
      .map((ev) => {
        const coords = ev.geometries?.[0]?.coordinates;

        if (
          !coords ||
          !Array.isArray(coords) ||
          coords.length < 2 ||
          typeof coords[0] !== 'number' ||
          typeof coords[1] !== 'number'
        ) {
          return null;
        }

        return {
          id: ev.id,
          title: ev.title,
          lat: coords[1],
          lng: coords[0],
        };
      })
      .filter(Boolean);
  }, [eventData]);

  useEffect(() => {
    if (!isLoaded || !map || !window.google?.maps?.marker?.AdvancedMarkerElement) {
      return;
    }

    markersRef.current.forEach((marker) => {
      marker.map = null;
    });
    markersRef.current = [];

    wildfireMarkers.forEach((item) => {
      const pin = document.createElement('div');
      pin.textContent = '🔥';
      pin.style.fontSize = '24px';
      pin.style.transform = 'translate(-50%, -100%)';
      pin.style.cursor = 'pointer';

      const marker = new window.google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: item.lat, lng: item.lng },
        title: item.title,
        content: pin,
      });

      marker.addListener('click', () => {
        setSelectedEvent(item);
      });

      markersRef.current.push(marker);
    });

    return () => {
      markersRef.current.forEach((marker) => {
        marker.map = null;
      });
      markersRef.current = [];
    };
  }, [isLoaded, map, wildfireMarkers]);

  if (loadError) {
    return <h1>Error loading Google Maps</h1>;
  }

  if (!isLoaded) {
    return <Loader />;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={3}
      onLoad={(mapInstance) => setMap(mapInstance)}
      onUnmount={() => setMap(null)}
      onClick={() => setSelectedEvent(null)}
      options={{ mapId: 'DEMO_MAP_ID' }}
    >
      {selectedEvent && (
        <OverlayView
          position={{ lat: selectedEvent.lat, lng: selectedEvent.lng }}
          mapPaneName={OverlayView.FLOAT_PANE}
        >
          <div className="location-info-wrapper">
            <LocationInfoBox
              info={selectedEvent}
              onClose={() => setSelectedEvent(null)}
            />
          </div>
        </OverlayView>
      )}
    </GoogleMap>
  );
};

export default Map;