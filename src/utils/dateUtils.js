// Format Date → "DD/MM/YYYY"
export const formatDateToDisplay = (date) => {
  if (!date || !(date instanceof Date) || isNaN(date)) return '';
  return date.toLocaleDateString('en-GB'); // DD/MM/YYYY
};

// Parse "DD/MM/YYYY" → Date
export const parseDisplayToDate = (str) => {
  if (!str) return null;

  const parts = str.split('/');
  if (parts.length !== 3) return null;

  const [dd, mm, yyyy] = parts.map((v) => v.trim());
  if (!dd || !mm || !yyyy) return null;
  if (yyyy.length !== 4) return null;

  const day = Number(dd);
  const month = Number(mm);
  const year = Number(yyyy);

  if (!day || !month || !year) return null;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > 31) return null;

  const d = new Date(year, month - 1, day);
  if (isNaN(d)) return null;

  // Check real date validity (e.g. avoids 31/02/2024)
  if (d.getDate() !== day || d.getMonth() !== month - 1 || d.getFullYear() !== year) {
    return null;
  }

  return d;
};
