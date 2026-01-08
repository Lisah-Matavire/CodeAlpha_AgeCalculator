(function () {
  const form = document.getElementById('age-form');
  const dayEl = document.getElementById('day');
  const monthEl = document.getElementById('month');
  const yearEl = document.getElementById('year');
  const errorEl = document.getElementById('error');
  const yearsOut = document.getElementById('years');
  const monthsOut = document.getElementById('months');
  const daysOut = document.getElementById('days');

  function clearError() { errorEl.textContent = ''; }
  function showError(msg) { errorEl.textContent = msg; }

  function isValidDate(y, m, d) {
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && (dt.getMonth() + 1) === m && dt.getDate() === d;
  }

  function daysInMonth(year, month) {
    return new Date(year, month, 0).getDate(); // month is 1-12 here
  }

  function calculateAgeComponents(birthDate, today) {
    let y = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth(); // 0-11
    let d = today.getDate() - birthDate.getDate();

    if (d < 0) {
      const prevMonthDays = daysInMonth(today.getFullYear(), today.getMonth() === 0 ? 12 : today.getMonth());
      d += prevMonthDays;
      m -= 1;
    }
    if (m < 0) {
      m += 12;
      y -= 1;
    }
    return { years: y, months: m, days: d };
  }

  function clampYearInput() {
    const thisYear = new Date().getFullYear();
    yearEl.setAttribute('max', String(thisYear));
  }

  function onSubmit(e) {
    e.preventDefault();
    clearError();

    const day = parseInt(dayEl.value, 10);
    const month = parseInt(monthEl.value, 10);
    const year = parseInt(yearEl.value, 10);

    if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
      showError('Please enter day, month, and year.');
      return;
    }
    if (year < 1900) {
      showError('Year must be 1900 or later.');
      return;
    }
    if (month < 1 || month > 12) {
      showError('Month must be between 1 and 12.');
      return;
    }
    const maxDay = daysInMonth(year, month);
    if (day < 1 || day > maxDay) {
      showError(`Day must be between 1 and ${maxDay} for the selected month.`);
      return;
    }
    if (!isValidDate(year, month, day)) {
      showError('Please enter a valid date.');
      return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    // Normalize time to avoid timezone edge cases
    birthDate.setHours(0,0,0,0);
    today.setHours(0,0,0,0);

    if (birthDate > today) {
      showError('Date of birth cannot be in the future.');
      return;
    }

    const { years, months, days } = calculateAgeComponents(birthDate, today);

    yearsOut.textContent = String(years);
    monthsOut.textContent = String(months);
    daysOut.textContent = String(days);
  }

  form.addEventListener('submit', onSubmit);
  clampYearInput();
})();
