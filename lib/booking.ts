import type { Service } from "../components/catalog";
export type DemoReservation = {
  date: string;
  slot: string;
  stylist: string;
  minutes: number;
};
export function bookingTotals(services: Service[], selected: string[]) {
  const chosen = services.filter((s) => selected.includes(s.id));
  return {
    chosen,
    total: chosen.reduce((sum, s) => sum + s.price, 0),
    minutes: chosen.reduce((sum, s) => sum + s.minutes, 0),
  };
}
export function availableArtist(
  artists: string[],
  reservations: DemoReservation[],
  day: string,
  start: number,
  minutes: number,
) {
  return artists.find(
    (artist) =>
      !reservations.some(
        (r) =>
          r.date === day &&
          r.stylist === artist &&
          start < Number(r.slot) + r.minutes &&
          start + minutes > Number(r.slot),
      ),
  );
}
export function availableStartTimes(
  minutes: number,
  isToday: boolean,
  nowMinutes: number,
) {
  return Array.from({ length: 22 }, (_, i) => 600 + i * 30).filter(
    (n) => n + minutes <= 1200 && (!isToday || n > nowMinutes + 15),
  );
}
