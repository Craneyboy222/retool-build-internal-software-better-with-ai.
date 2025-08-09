import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10 }) => {
  return (
    <div className="w-full h-64 bg-gray-200 rounded-md shadow-md">
      {/* Placeholder for map rendering */}
      <p className="text-center">Map Component: Lat {latitude}, Long {longitude}, Zoom {zoom}</p>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
};

export default Map;
