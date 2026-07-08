import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';

/**
 * Like useState, but hydrates from AsyncStorage on mount and writes back on
 * every change after hydration. Storage failures are non-fatal — the state
 * simply behaves as in-memory state. The third element flips to true once
 * hydration has finished (whether or not a stored value was found).
 */
export function usePersistedState<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>, boolean] {
  const [value, setValue] = useState<T>(initialValue);
  const hydrated = useRef(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!cancelled && raw != null) {
          setValue(JSON.parse(raw) as T);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          hydrated.current = true;
          setIsHydrated(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  useEffect(() => {
    if (!hydrated.current) {
      return;
    }
    AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => {});
  }, [key, value]);

  return [value, setValue, isHydrated];
}
