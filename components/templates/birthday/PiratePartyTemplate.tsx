// /Users/juanhernandez/react/invitaciones-digitales/components/templates/birthday/PiratePartyTemplate.tsx

import React from "react";
import { TemplateComponentProps } from "../../../config/templateCatalog";
import { MapPinIcon } from "../../Icons";

const PiratePartyTemplate: React.FC<TemplateComponentProps> = ({
  invitation,
  onRsvp,
}) => {
  const { eventName, date, time, location, host, additionalInfo } = invitation;

  // Estilo para simular un papel de pergamino o mapa antiguo
  const containerStyle: React.CSSProperties = {
    fontFamily: "'Papyrus', 'fantasy'",
    backgroundColor: "#fdf5e6", // Un color crema como el papel viejo
    backgroundImage:
      "url(https://www.transparenttextures.com/patterns/old-paper.png)", // Textura sutil de papel
    border: "10px solid #8B4513", // Borde de madera oscura
    borderRadius: "15px",
    boxShadow: "5px 5px 15px rgba(0,0,0,0.5)",
    padding: "40px",
    color: "#5a2d0c", // Color de tinta marrón oscuro
    maxWidth: "600px",
    margin: "40px auto",
  };

  return (
    <div style={containerStyle}>
      <div className="text-center">
        <h1
          className="text-5xl font-bold mb-4"
          style={{ fontFamily: "'Blackletter', 'serif'" }}
        >
          ¡Ahoy, Grumete!
        </h1>
        <p className="text-2xl mb-6">
          Estás invitado a la fiesta de cumpleaños pirata de
        </p>
        <h2
          className="text-6xl font-bold text-red-800 mb-8"
          style={{ fontFamily: "'Blackletter', 'serif'" }}
        >
          {host}
        </h2>
      </div>

      <div className="border-t-4 border-b-4 border-dashed border-amber-800 py-6 my-6">
        <p className="text-3xl text-center mb-4">El Tesoro se encuentra en:</p>
        <div className="flex items-center justify-center text-2xl mb-2">
          <MapPinIcon className="h-8 w-8 mr-3 text-red-800" />
          <span>{location.name}</span>
        </div>
        <p className="text-center text-lg">{location.address}</p>
      </div>

      <div className="grid grid-cols-2 gap-8 text-center my-8">
        <div>
          <h3 className="text-3xl font-bold mb-2">La Fecha</h3>
          <p className="text-2xl">{date}</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold mb-2">La Hora</h3>
          <p className="text-2xl">{time}</p>
        </div>
      </div>

      <div className="text-center mt-8">
        <h3 className="text-3xl font-bold mb-3">Notas del Capitán:</h3>
        <p className="text-xl italic">{additionalInfo}</p>
      </div>

      <div className="text-center mt-12">
        <img
          src="https://i.imgur.com/c1O4sJm.png"
          alt="Calavera y Huesos"
          className="h-24 w-24 mx-auto"
        />
      </div>
    </div>
  );
};

export default PiratePartyTemplate;
