import { useEffect, useRef, useState, useCallback } from "react";
import Zeroconf from "react-native-zeroconf";

type Device = {
  name: string;
  ip: string;
  port?: number;
};

type UseDevicesReturn = {
  devices: Device[];
  isScanning: boolean;
  error: string | null;
  startScan: () => void;
  stopScan: () => void;
};

export const useDevices = (): UseDevicesReturn => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const zeroconfRef = useRef<Zeroconf | null>(null);

  const stopScan = useCallback(() => {
    if (zeroconfRef.current) {
      zeroconfRef.current.removeDeviceListeners();
      zeroconfRef.current.stop();
      zeroconfRef.current = null;
      setIsScanning(false);
    }
  }, []);

  const startScan = useCallback(() => {
    if (zeroconfRef.current) {
      stopScan();
    }

    setDevices([]);
    setError(null);
    setIsScanning(true);

    const zeroconf = new Zeroconf();
    zeroconfRef.current = zeroconf;

    zeroconf.on("resolved", (service) => {
      const ip = service.addresses?.[0];
      if (!ip) return;

      setDevices((prev) => {
        const exists = prev.some(
          (d) => d.name === service.name && d.ip === ip
        );
        if (exists) return prev;
        return [...prev, { name: service.name, ip, port: service.port }];
      });
    });

    zeroconf.on("error", (err) => {
      console.error("Zeroconf error:", err);
      setError("Failed to scan for devices");
      setIsScanning(false);
    });

    zeroconf.scan("http", "tcp", "local.");
  }, [stopScan]);

  useEffect(() => {
    startScan();
    return () => {
      stopScan();
    };
  }, [startScan, stopScan]);

  return {
    devices,
    isScanning,
    error,
    startScan,
    stopScan,
  };
};