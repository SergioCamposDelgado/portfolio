import { useEffect, useState } from 'react';

const MADRID_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

/**
 * Returns the live wall-clock time in Europe/Madrid (Seville, Spain).
 */
export function useLiveClock(): string {
  const [time, setTime] = useState(() => MADRID_FORMATTER.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(MADRID_FORMATTER.format(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
