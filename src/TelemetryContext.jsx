import React, { createContext, useContext, useState } from 'react';

const TelemetryContext = createContext();

export const TelemetryProvider = ({ children }) => {
  const [telemetry, setTelemetry] = useState({
    sector: "Sector 18H",
    coordinates: {
      ra: "18h 55m 01s",
      dec: "-30° 28' 42\""
    },
    magnitude: -26.74,
    systemStatus: "Live Telemetry Linked",
    skyFilter: "Visible Light",
    currentObject: "Sagittarius A*"
  });

  const updateTelemetry = (newValues) => {
    setTelemetry(prev => ({ ...prev, ...newValues }));
  };

  return (
    <TelemetryContext.Provider value={{ telemetry, updateTelemetry }}>
      {children}
    </TelemetryContext.Provider>
  );
};

export const useTelemetry = () => {
  const context = useContext(TelemetryContext);
  if (!context) {
    throw new Error('useTelemetry must be used within a TelemetryProvider');
  }
  return context;
};
