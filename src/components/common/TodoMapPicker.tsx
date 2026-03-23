import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat, toLonLat } from 'ol/proj';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';

interface TodoMapPickerProps {
  value?: { type: string; coordinates: number[] } | null;
  onChange: (value: { type: string; coordinates: number[] }) => void;
}

export const TodoMapPicker: React.FC<TodoMapPickerProps> = ({ value, onChange }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const vectorSource = useRef(new VectorSource());

  useEffect(() => {
    if (!mapRef.current) return;

    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({ source: new OSM() }),
        new VectorLayer({ source: vectorSource.current })
      ],
      view: new View({ center: fromLonLat([34.7818, 32.0853]), zoom: 7 }) 
    });

    map.on('click', (e) => {
      const coords = toLonLat(e.coordinate);
      onChange({ type: 'Point', coordinates: coords });
    });

    return () => map.setTarget(undefined);
  }, [onChange]);

  useEffect(() => {
    vectorSource.current.clear();
    if (value?.coordinates) {
      vectorSource.current.addFeature(
        new Feature(new Point(fromLonLat(value.coordinates)))
      );
    }
  }, [value]);

  return (
    <Box 
      ref={mapRef} 
      sx={{ 
        width: '100%', 
        height: '200px', 
        mt: 1, 
        borderRadius: 1, 
        overflow: 'hidden', 
        border: '1px solid #ccc' 
      }} 
    />
  );
};