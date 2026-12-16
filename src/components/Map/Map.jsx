import React from "react";
import classes from "./Map.module.scss";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { icon } from "leaflet";
import "leaflet/dist/leaflet.css";
import pin from "leaflet/dist/images/marker-icon.png";

const location = [53.64392618108898, 26.790249696053536];
const marker = icon({ iconUrl: pin, iconSize: [25, 41], iconAnchor: [12, 41] });

export const Map = () => (
    <section className={classes.map} id="BlockMap">
        <div className="g-container">
            <h2>Как добраться</h2>
            <div className={classes.panel}>
                <div className={classes.info}>
                    <h3>Деревня Янушки</h3>
                    <p>58 км от МКАД по Брестскому направлению в сторону Рубежевичей. Зимой дорогу к дому чистят.</p>
                    <a href="tel:+375293482358">+375 29 348-23-58</a>
                    <a href="tel:+375296516568">+375 29 651-65-68</a>
                    <a href={`https://www.google.com/maps/dir/?api=1&destination=${location.join(",")}`} target="_blank" rel="noreferrer">Построить маршрут ↗</a>
                </div>
                <MapContainer className={classes.canvas} center={location} zoom={14} scrollWheelZoom={false}>
                    <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Marker position={location} icon={marker} alt="Избушка в Янушках" />
                </MapContainer>
            </div>
        </div>
    </section>
);
