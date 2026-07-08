import * as Location from 'expo-location';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Platform } from 'react-native';

import { usePersistedState } from '@/hooks/use-persisted-state';

export type DeliveryLocation = {
  label: string;
  source: 'gps' | 'ip' | 'manual';
  latitude?: number;
  longitude?: number;
};

type LocationContextValue = {
  location: DeliveryLocation | null;
  /** Which lookup is currently running, if any. */
  detecting: 'gps' | 'ip' | null;
  error: string | null;
  /** Precise device location — asks for permission, falls back with an error. */
  detectViaGps: () => Promise<void>;
  /** Approximate location from the device's public IP — no permission needed. */
  detectViaIp: () => Promise<void>;
  /** Manual override, e.g. "Peckham, London". */
  setManualLocation: (label: string) => void;
};

const LocationContext = createContext<LocationContextValue | null>(null);

function joinPlace(...parts: (string | null | undefined)[]): string {
  return [...new Set(parts.filter((p): p is string => !!p && p.trim().length > 0))].join(', ');
}

async function fetchJson(url: string, timeoutMs = 8000): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

/** Coordinates → human-readable place, works on every platform. */
async function reverseGeocode(latitude: number, longitude: number): Promise<string | null> {
  // Native platforms have a built-in geocoder; prefer it.
  if (Platform.OS !== 'web') {
    try {
      const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
      const label = joinPlace(
        place?.city ?? place?.subregion,
        place?.region ?? place?.country
      );
      if (label) {
        return label;
      }
    } catch {
      // fall through to the web service
    }
  }
  try {
    const data = await fetchJson(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );
    const label = joinPlace(
      data.city || data.locality,
      data.principalSubdivision || data.countryName
    );
    return label || null;
  } catch {
    return null;
  }
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocation, hydrated] = usePersistedState<DeliveryLocation | null>(
    'globalbite.location',
    null
  );
  const [detecting, setDetecting] = useState<'gps' | 'ip' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const autoDetected = useRef(false);
  const inFlight = useRef<'gps' | 'ip' | null>(null);

  const detectViaIp = useCallback(async () => {
    if (inFlight.current === 'ip') {
      return;
    }
    inFlight.current = 'ip';
    setDetecting('ip');
    setError(null);
    try {
      let label: string | null = null;
      let latitude: number | undefined;
      let longitude: number | undefined;
      try {
        const data = await fetchJson('https://ipwho.is/');
        if (data.success === false) {
          throw new Error(data.message ?? 'lookup failed');
        }
        label = joinPlace(data.city, data.region, data.country);
        latitude = data.latitude;
        longitude = data.longitude;
      } catch {
        const data = await fetchJson('https://ipapi.co/json/');
        if (data.error) {
          throw new Error(data.reason ?? 'lookup failed');
        }
        label = joinPlace(data.city, data.region, data.country_name);
        latitude = data.latitude;
        longitude = data.longitude;
      }
      if (!label) {
        throw new Error('empty result');
      }
      // A GPS result that landed meanwhile is more precise — don't clobber it.
      if (inFlight.current === 'ip') {
        setLocation({ label, source: 'ip', latitude, longitude });
      }
    } catch {
      if (inFlight.current === 'ip') {
        setError('Could not detect your location from your network. Try GPS or set it manually.');
      }
    } finally {
      if (inFlight.current === 'ip') {
        inFlight.current = null;
        setDetecting(null);
      }
    }
  }, [setLocation]);

  const detectViaGps = useCallback(async () => {
    if (inFlight.current === 'gps') {
      return;
    }
    inFlight.current = 'gps';
    setDetecting('gps');
    setError(null);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        setError(
          'Location permission was denied. Allow it in your device settings, or set your location manually.'
        );
        return;
      }
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const { latitude, longitude } = position.coords;
      const label =
        (await reverseGeocode(latitude, longitude)) ??
        `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`;
      setLocation({ label, source: 'gps', latitude, longitude });
    } catch {
      setError('Could not get a GPS fix. Try again outdoors, use IP detection, or set it manually.');
    } finally {
      if (inFlight.current === 'gps') {
        inFlight.current = null;
        setDetecting(null);
      }
    }
  }, [setLocation]);

  const setManualLocation = useCallback(
    (label: string) => {
      const trimmed = label.trim();
      if (!trimmed) {
        return;
      }
      setError(null);
      setLocation({ label: trimmed, source: 'manual' });
    },
    [setLocation]
  );

  // First launch (nothing stored yet): detect from IP automatically — it
  // needs no permission prompt. GPS stays opt-in from the location screen.
  useEffect(() => {
    if (hydrated && location === null && !autoDetected.current) {
      autoDetected.current = true;
      detectViaIp();
    }
  }, [hydrated, location, detectViaIp]);

  const value = useMemo<LocationContextValue>(
    () => ({ location, detecting, error, detectViaGps, detectViaIp, setManualLocation }),
    [location, detecting, error, detectViaGps, detectViaIp, setManualLocation]
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useDeliveryLocation(): LocationContextValue {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useDeliveryLocation must be used within a LocationProvider');
  }
  return context;
}
