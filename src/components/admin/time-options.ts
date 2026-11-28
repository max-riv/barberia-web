/**
 * Horas de los editores del panel: cada 30 minutos, de 00:00 a 23:30. Se
 * renderizan desde el servidor para que los selects funcionen sin JavaScript.
 */
export type TimeOption = { value: string; label: string };

export const HALF_HOUR_OPTIONS: readonly TimeOption[] = Array.from(
  { length: 48 },
  (_, index) => {
    const hour = Math.floor(index / 2);
    const minute = index % 2 === 0 ? "00" : "30";
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    const meridiem = hour < 12 ? "a.m." : "p.m.";

    return {
      value: `${String(hour).padStart(2, "0")}:${minute}`,
      label: `${displayHour}:${minute} ${meridiem}`,
    };
  },
);
