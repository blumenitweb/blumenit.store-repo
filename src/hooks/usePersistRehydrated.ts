import { useEffect, useState } from "react";
import { persistor } from "../redux/store";

/**
 * Returns true once redux-persist has restored state from localStorage.
 *
 * Pages that skip the PersistGate (see `skipPersistGate` in _app.tsx) render
 * before rehydration. Any dispatch to a persisted slice made before then would
 * be overwritten by the REHYDRATE action, so gate those effects on this flag.
 */
const usePersistRehydrated = () => {
  const [rehydrated, setRehydrated] = useState(
    () => typeof window !== "undefined" && persistor.getState().bootstrapped
  );

  useEffect(() => {
    if (rehydrated) return;
    const check = () => {
      if (persistor.getState().bootstrapped) {
        setRehydrated(true);
        unsubscribe();
      }
    };
    const unsubscribe = persistor.subscribe(check);
    check();
    return unsubscribe;
  }, [rehydrated]);

  return rehydrated;
};

export default usePersistRehydrated;
