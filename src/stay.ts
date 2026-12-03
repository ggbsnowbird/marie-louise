export interface Stay { arrival: string; departure: string; guests: string }

export function parisToday(now = new Date()): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(now);
}

function parseDay(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const timestamp = Date.parse(`${value}T12:00:00Z`);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== value) return null;
  return timestamp;
}

export function stayNights(arrival: string, departure: string): number {
  const start = parseDay(arrival), end = parseDay(departure);
  return start === null || end === null ? 0 : Math.round((end - start) / 86_400_000);
}

export function validateStay(stay: Stay, today = parisToday()): string | null {
  if (parseDay(stay.arrival) === null || parseDay(stay.departure) === null) return 'Choisissez une date d’arrivée et une date de départ.';
  if (stay.arrival < today) return 'La date d’arrivée doit être aujourd’hui ou une date future.';
  if (stayNights(stay.arrival, stay.departure) < 1) return 'Le départ doit être après l’arrivée.';
  if (!['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'plus'].includes(stay.guests)) return 'Précisez le nombre de voyageurs.';
  return null;
}

export function formatDay(value: string): string {
  const day = parseDay(value);
  return day === null ? '' : new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(day);
}

export function staySummary(stay: Stay): string {
  return `Projet de séjour à Marie-Louise — Les Sables-d’Olonne\n\nArrivée : ${formatDay(stay.arrival)}\nDépart : ${formatDay(stay.departure)}\nDurée : ${stayNights(stay.arrival, stay.departure)} nuit(s)\nVoyageurs : ${stay.guests === 'plus' ? 'Plus de 10 — capacité à confirmer' : stay.guests}\n\nDisponibilité, capacité d’accueil et tarif à confirmer. Ce récapitulatif ne constitue pas une réservation.`;
}
