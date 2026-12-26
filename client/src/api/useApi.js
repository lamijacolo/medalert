import { useCallback, useEffect, useState } from 'react';
import { api } from './client.js';

/** Loads data with GET when the component opens and whenever `path` changes. */
export function useApi(path) {
  const [state, setState] = useState({ data: null, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false; // true when a newer request has replaced this one
    api.get(path).then(
      (data) => { if (!ignore) setState({ data, error: null }); },
      (error) => { if (!ignore) setState({ data: null, error }); },
    );
    return () => { ignore = true; };
  }, [path, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);
  return { ...state, reload };
}
