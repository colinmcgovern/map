import React, { useState } from "react";
import { MapContainer } from 'react-leaflet/MapContainer'
import { TileLayer } from 'react-leaflet/TileLayer'
import { Marker, Popup, GeoJSON } from 'react-leaflet';
import { useRef } from 'react';
import L from 'leaflet';
import style from "@/app/constants/style";

import "leaflet/dist/leaflet.css"

import statesData from "@/app/constants/duval.js";

export default function MapComponent({
    setHoveredRegion,
    setSelectedRegion
}) {

    const onEachFeature = (feature, layer) => {
        layer.on({
            mouseover: (e) => {
                setHoveredRegion(feature.properties.name);
                e.target.setStyle({
                    fillColor: style["blue"],
                    fillOpacity: 0.7,
                });
            },
            mouseout: (e) => {
                setHoveredRegion(null);
                e.target.setStyle({
                    fillColor: style["blue"],
                    fillOpacity: 0.2,
                });
            },
            click: (e) => {
                setSelectedRegion(feature);
            },
        });
    };

    return (
        <MapContainer
            center={[30.328854394587765, -81.66129988166357]}
            zoom={13}
            scrollWheelZoom={true}
        >
            <GeoJSON
                data={statesData !== undefined ? statesData : {}}
                style={() => ({
                    fillColor: style["blue"],
                    fillOpacity: 0.2,
                })}
                onEachFeature={onEachFeature}
            />

            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[51.505, -0.09]}>
            <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
            </Popup>
            </Marker>
        </MapContainer>
    )
}