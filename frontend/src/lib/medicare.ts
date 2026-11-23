import { useState, useEffect, useCallback } from 'react';

export const MEDICARE_URL = 'https://medicare-web.mallikarjunr444.workers.dev/';
export const MEDICARE_EVENT = 'medicus:medicare-revealed';

export const getMediCareRevealed = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem('medicare_revealed') === 'true';
  } catch {
    return false;
  }
};

export const setMediCareRevealed = (revealed: boolean): void => {
  if (typeof window === 'undefined') return;
  try {
    if (revealed) {
      sessionStorage.setItem('medicare_revealed', 'true');
    } else {
      sessionStorage.removeItem('medicare_revealed');
    }
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(MEDICARE_EVENT, { detail: { revealed } }));
};

export const useMediCareReveal = () => {
  const [isRevealed, setIsRevealed] = useState<boolean>(() => getMediCareRevealed());

  useEffect(() => {
    const handleEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ revealed: boolean }>;
      if (customEvent.detail && typeof customEvent.detail.revealed === 'boolean') {
        setIsRevealed(customEvent.detail.revealed);
      } else {
        setIsRevealed(getMediCareRevealed());
      }
    };

    window.addEventListener(MEDICARE_EVENT, handleEvent);
    return () => window.removeEventListener(MEDICARE_EVENT, handleEvent);
  }, []);

  const reveal = useCallback(() => {
    setMediCareRevealed(true);
  }, []);

  const collapse = useCallback(() => {
    setMediCareRevealed(false);
  }, []);

  return { isRevealed, reveal, collapse };
};
