/* eslint-disable react/prop-types */
import { useState } from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import Modal from "@/components/ui/Modal";

const API_KEY = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAP_ID;
const MapModal = ({ active, handleClose, handlePosition }) => {
  const [zoom, setZoom] = useState(12);
  const [position, setPosition] = useState({ lat: 24.8607, lng: 67.0011 });
  const handleZoomChange = (event) => {
    setZoom(event?.detail?.zoom);
  };

  const handleDragEnd = (e) => {
    setPosition({ lat: e.latLng.lat(), lng: e.latLng.lng() });
  };

  return (
    <>
      <Modal
        title="Location Picker"
        label="Location Picker"
        labelClass="btn-outline-dark"
        activeModal={active}
        onClose={handleClose}
        themeClass="bg-main"
        centered={true}
        noFade={false}
        className="w-full h-[70vh] my-8"
      >
        <div style={{ height: "48vh", width: "100%" }}>
          <APIProvider apiKey={API_KEY}>
            <Map
              zoom={zoom}
              defaultCenter={{ lat: 24.8607, lng: 67.0011 }}
              gestureHandling={"greedy"}
              disableDefaultUI={true}
              mapId={MAP_ID}
              onZoomChanged={handleZoomChange}
              className="rounded-md h-full"
            >
              <AdvancedMarker
                position={position}
                draggable
                onDragEnd={handleDragEnd}
              />
            </Map>
          </APIProvider>
          <div className="flex justify-end mt-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handlePosition(position)}
            >
              Confirm
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default MapModal;
