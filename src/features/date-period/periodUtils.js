// Exact difference: returns { years, months, days }
export function calculateExactYMD(from, to) {
  let d1 = from.getDate();
  let m1 = from.getMonth() + 1;
  let y1 = from.getFullYear();

  let d2 = to.getDate();
  let m2 = to.getMonth() + 1;
  let y2 = to.getFullYear();

  let years = y2 - y1;
  let months = m2 >= m1 ? m2 - m1 : (years--, 12 + m2 - m1);
  let days = d2 >= d1 ? d2 - d1 : (--months, getDaysInMonth(y1, m1) + d2 - d1);

  if (months < 0) {
    months = 11;
    years--;
  }

  return { years, months, days };
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}
