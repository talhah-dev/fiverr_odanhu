import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import backbase from '../../context/BackbaseClient';

// Fix Leaflet's default icon paths when using Webpack or CRA
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// ClickableMap component
const Map = ({
  initialPoints = [],
  /* center = [51.505, -0.09], */
  zoom = 9,
  NAVBAR_HEIGHT
}) => {
  const [points, setPoints] = useState(initialPoints);

  const label_height = 15
  const TOTAL_HEIGHT = (parseInt/* Float */(NAVBAR_HEIGHT) + label_height) + NAVBAR_HEIGHT.replace(/[0-9.]/g, "");

  const belgiumBounds = [[48.8792, -0.1703], [52.1706, 8.3057]];
  const centerOfLeuven = [50.8562, 4.6857];

  // Hook to handle map clicks
  /* function MapClickHandler() {
    useMapEvents({
      click(e) {
        // Add new marker on click
        setPoints(current => [...current, { position: e.latlng }]);
      },
    });
    return null;
  } */
  
  /* const [stores, setStores] = useState([]) */
  const [loading, setLoading] = useState(true)  // use toastify
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function fetchStores() {
      try {
        // 1. Query your 'stores' table
        const { data, error } = await backbase
          .from('stores')
          .select('*, brand:brands(*)')

        if (error) throw error

        // 2. Map into the shape you want
        const mapped = data.map(({ latitude, longitude, brand, brand_id, ...rest }) => ({
          ...rest,
          position: { lat: latitude, lng: longitude },
          brand,
        }))
        /* console.log(mapped) */

        if (isMounted) {
          setPoints(mapped)
          setLoading(false)
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error loading stores:', err)
          setError(err)
          setLoading(false)
        }
      }
    }

    fetchStores()

    // Cleanup to avoid state updates on unmounted component
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div style={{height: `calc(100vh - ${TOTAL_HEIGHT})`}} className='w-screen'>
        <MapContainer
        maxBounds={belgiumBounds}
        center={centerOfLeuven}
        zoom={zoom}
        minZoom={8}
        style={{ height: '100%', width: '100%' }}
        className='z-[45]'  // for FeedbackWidget
        >
        <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {/* Handler for map clicks */}
        {/* <MapClickHandler /> */}

        {/* Render markers for each point */}
        {points.map((point, idx) => (
            <Marker key={idx} position={point.position}>
            <Popup>
              <div className="max-w-xs p-2 bg-white space-y-2">
                {/* Store title */}
                <h3 className="text-xl font-semibold">{point.name}</h3>

                {/* Brand badge (category) */}
                <span className="inline-block px-2 py-1 text-sm font-medium text-white bg-orange-500 rounded-full">
                  {point.brand.category}
                </span>

                {/* Slogan */}
                {/* {point.brand.slogan && (
                  <p className="mt-1 text-gray-600 italic">
                    “{point.brand.slogan}”
                  </p>
                )} */}

                {/* Address */}
                <p className="text-sm text-gray-700">
                  📍 {point/* .address */.street} {point/* .address */.number}
                  {point/* .address */.street2 && `, ${point/* .address */.street2}`}
                  <br />
                  {point/* .address */.postalCode} {point/* .address */.city}, {point/* .address */.country}
                </p>

                {/* Coordinates */}
                <p className="text-sm text-gray-500">
                  Lat: {point.position.lat.toFixed(4)}, Lng: {point.position.lng.toFixed(4)}
                </p>

                {/* Brand name & followers */}
                <div className="flex flex-col justify-between text-sm text-gray-600">
                  <div>
                    <strong>Brand:</strong> {point.brand.name}
                  </div>
                  {point.brand.followers != null && (
                    <div>
                      <strong>Fans:</strong> {point.brand.followers.toLocaleString()}
                    </div>
                  )}
                </div>

                {/* Optional: Brand logo */}
                {point.brand.logo_url && (
                  <img
                    src={point.brand.logo_url}
                    alt={`${point.brand.name} logo`}
                    className="w-12 h-12 mt-2 rounded-full mx-auto"
                  />
                )}
              </div>
            </Popup>
            </Marker>
        ))}
        </MapContainer>
    </div>
  );
};

export default Map;