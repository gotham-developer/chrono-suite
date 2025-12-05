export function computeEventTimer(eventDate) {
  const now = new Date();
  const diffMs = eventDate - now;

  const isFuture = diffMs > 0;
  const abs = Math.abs(diffMs);

  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);
  const seconds = Math.floor((abs / 1000) % 60);

  return {
    mode: isFuture ? 'until' : 'since',
    days,
    hours,
    minutes,
    seconds,
    dateString: eventDate.toLocaleDateString(undefined, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  };
}
