export function calculateLiveAge(dob) {
  const now = new Date();
  const diffMs = now - dob;

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const years = Math.floor(days / 365.25);
  const totalMonths = Math.floor(days / 30.44);
  const months = totalMonths % 12;

  // Remaining days after removing full months
  const remainingDays = Math.floor(days - totalMonths * 30.44);

  return {
    years,
    months,
    days: remainingDays,

    hours: hours % 24,
    minutes: minutes % 60,
    seconds: seconds % 60,

    totalYears: years,
    totalMonths,
    totalWeeks: Math.floor(days / 7),
    totalDays: days,
    totalHours: hours,
    totalMinutes: minutes,
    totalSeconds: seconds,
  };
}
