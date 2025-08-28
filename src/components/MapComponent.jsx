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
    hoveredRegion,
    selectedRegion,
    setHoveredRegion,
    setSelectedRegion
}) {

    const onEachFeature = (feature, layer) => {
        layer.on({
            mouseover: (e) => {
                setHoveredRegion(feature);
                // e.target.setStyle({
                //     fillColor: style["blue"],
                //     fillOpacity: 0.7,
                // });
                e.target.bindTooltip(feature.properties.neighborhoods[0].neighborhood, { permanent: false }).openTooltip();
            },
            mouseout: (e) => {
                setHoveredRegion(null);
                // e.target.setStyle({
                //     fillColor: style["blue"],
                //     fillOpacity: 0.2,
                // });
            },
            click: (e) => {
                setSelectedRegion(feature);
            },
        });
    };

    const deepEqual = (a, b) => {
        if (a === b) return true;
        if (typeof a !== "object" || typeof b !== "object" || a == null || b == null) return false;
        const keysA = Object.keys(a);
        const keysB = Object.keys(b);
        if (keysA.length !== keysB.length) return false;
        for (let key of keysA) {
            if (!keysB.includes(key) || !deepEqual(a[key], b[key])) return false;
        }
        return true;
    };

    return (
        <MapContainer
            center={[30.328854394587765, -81.66129988166357]}
            zoom={11}
            scrollWheelZoom={true}
        >
            <GeoJSON
                data={statesData !== undefined ? statesData : {}}
                style={(feature) => ({
                    fillColor: feature && selectedRegion && 
                        deepEqual(selectedRegion, feature) ? style["orange"] : (
                            deepEqual(hoveredRegion, feature) ? style["yellow"] : style["blue"]),
                    
                    fillOpacity: 0.5,
                })}
                onEachFeature={(feature, layer) => {
                    onEachFeature(feature, layer);
                    layer.on({
                        click: () => {
                            feature.properties.isSelected = true;
                            setSelectedRegion(feature);
                        },
                    });
                }}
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