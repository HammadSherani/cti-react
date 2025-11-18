/* eslint-disable react/prop-types */
import { APIProvider, AdvancedMarker, Map } from '@vis.gl/react-google-maps';
import { useState } from 'react';
const API_KEY = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAP_ID;

const Location = ({ position }) => {
  const [zoom, setZoom] = useState(12);
  const handleZoomChange = (event) => {
    setZoom(event?.detail?.zoom);
  };
  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        zoom={zoom}
        defaultCenter={{ lat: parseFloat(position.lat), lng: parseFloat(position.lng) }}
        gestureHandling={'greedy'}
        mapId={MAP_ID}
        onZoomChanged={handleZoomChange}
        className="rounded-md h-full"
      >
        <AdvancedMarker position={{ lat: parseFloat(position.lat), lng: parseFloat(position.lng) }} />
      </Map>
    </APIProvider>
  );
};

export default Location;
