import { useCallback, useEffect, useState } from 'react';
import { readJSON, writeJSON } from '../lib/storage';

const KEY = 'jobfinder:saved';

export function useSavedJobs(defaultIds = []) {
  const [savedIds, setSavedIds] = useState(() => {
    const stored = readJSON(KEY, null);
    return new Set(Array.isArray(stored) ? stored : defaultIds);
  });

  useEffect(() => {
    writeJSON(KEY, [...savedIds]);
  }, [savedIds]);

  const toggleSaved = useCallback((id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return { savedIds, toggleSaved };
}
