import { useCallback, useMemo, useState } from 'react';
import { casts, DEFAULT_CAST_ID } from '../data/casts.js';
import { derivePartials } from '../lib/tuning.js';

/**
 * Owns which cast is selected, and nothing else.
 *
 * Selection lives here rather than inside the ladder so the ladder stays
 * a pure function of its props — it can be rendered from any source later
 * without unpicking state out of it.
 *
 * `nonce` increments on every change. The reduced-motion path uses it to
 * remount a one-shot flash element, so a person who has movement turned
 * off still gets told that something happened.
 */
export function useSelectedCast() {
  const [selectedId, setSelectedId] = useState(DEFAULT_CAST_ID);
  const [nonce, setNonce] = useState(0);

  const select = useCallback((id) => {
    setSelectedId((current) => {
      if (current === id) return current;
      setNonce((n) => n + 1);
      return id;
    });
  }, []);

  const selectedCast = useMemo(
    () => casts.find((cast) => cast.id === selectedId) ?? casts[0],
    [selectedId],
  );

  const partials = useMemo(() => derivePartials(selectedCast), [selectedCast]);

  return { casts, selectedId, selectedCast, partials, select, nonce };
}
