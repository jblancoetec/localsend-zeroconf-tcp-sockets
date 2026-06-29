import { useEffect, useState } from "react";
import Zeroconf from "react-native-zeroconf";

type Dispositivo = {
  nombre: string;
  ip: string;
};

export const useDispositivos = () => {
  const [dispositivos, cambiarDispositivos] = useState<Dispositivo[]>([]);

  useEffect(() => {
    const zeroconf = new Zeroconf();

    // Listen for resolved services
    zeroconf.on("resolved", (service) => {
      console.log("Found service:", service.name);
      console.log("IP addresses:", service.addresses);
      console.log("Port:", service.port);
      cambiarDispositivos([
        ...dispositivos,
        {
          nombre: service.name,
          ip: service.addresses[0],
        },
      ]);
    });

    // Start scanning for HTTP services
    zeroconf.scan("http", "tcp", "local.");

    return () => {
      zeroconf.removeDeviceListeners();
      zeroconf.stop();
    };
  }, []);

  return {
    dispositivos,
  };
};
