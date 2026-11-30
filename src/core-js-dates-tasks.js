/** ********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                               *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date       *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Representing_dates_times      *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl       *
 *                                                                                             *
 ********************************************************************************************* */

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const MS_PER_DAY = 86400000;

/**
 * By the passed date returns the number of seconds elapsed since 00:00 01.01.1970.
 */
function dateToTimestamp(date) {
  return new Date(date).getTime();
}

/**
 * Returns the time in hh:mm:ss format from the received date.
 */
function getTime(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Returns the name of the day of the week for a given date string.
 */
function getDayName(date) {
  return DAY_NAMES[new Date(date).getUTCDay()];
}

/**
 * Returns the date of the next Friday from a given date.
 */
function getNextFriday(date) {
  const d = new Date(date);
  const day = d.getUTCDay();
  let diff = 5 - day;
  if (diff <= 0) {
    diff += 7;
  }
  d.setUTCDate(d.getUTCDate() + diff);
  return d;
}

/**
 * Returns the number of days in a specified month and year.
 */
function getCountDaysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}

/**
 * Returns the total number of days between two dates, including both the start and end dates.
 */
function getCountDaysOnPeriod(dateStart, dateEnd) {
  const start = new Date(dateStart).getTime();
  const end = new Date(dateEnd).getTime();
  return (end - start) / MS_PER_DAY + 1;
}

/**
 * Returns true if a given date is within a specified range, including both the start and end dates.
 */
function isDateInPeriod(date, period) {
  const target = new Date(date).getTime();
  const start = new Date(period.start).getTime();
  const end = new Date(period.end).getTime();
  return target >= start && target <= end;
}

/**
 * Returns the date formatted in 'M/D/YYYY, hh:mm:ss a'.
 */
function formatDate(date) {
  return new Date(date).toLocaleString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}

/**
 * Returns the total number of weekend days (Saturdays and Sundays) in a specified month and year.
 */
function getCountWeekendsInMonth(month, year) {
  const daysInMonth = new Date(year, month, 0).getDate();
  let count = 0;

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dayOfWeek = new Date(year, month - 1, day).getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      count += 1;
    }
  }

  return count;
}

/**
 * Returns the week number of the year for a given date (ISO 8601).
 */
function getWeekNumberByDate(date) {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / MS_PER_DAY + 1) / 7);
}

/**
 * Returns the date of the next Friday the 13th from a given date.
 */
function getNextFridayThe13th(date) {
  const d = new Date(date.getTime());
  d.setDate(d.getDate() + 1);

  while (d.getDay() !== 5 || d.getDate() !== 13) {
    d.setDate(d.getDate() + 1);
  }

  return d;
}

/**
 * Returns the quarter of the year for a given date.
 */
function getQuarter(date) {
  return Math.floor(date.getMonth() / 3) + 1;
}

/**
 * Generates an employee's work schedule within a specified date range.
 */
function getWorkSchedule(period, countWorkDays, countOffDays) {
  const [sd, sm, sy] = period.start.split('-').map(Number);
  const [ed, em, ey] = period.end.split('-').map(Number);
  const start = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  const cycle = countWorkDays + countOffDays;
  const result = [];
  const current = new Date(start.getTime());
  let dayIndex = 0;

  while (current <= end) {
    if (dayIndex % cycle < countWorkDays) {
      const day = String(current.getDate()).padStart(2, '0');
      const month = String(current.getMonth() + 1).padStart(2, '0');
      result.push(`${day}-${month}-${current.getFullYear()}`);
    }
    current.setDate(current.getDate() + 1);
    dayIndex += 1;
  }

  return result;
}

/**
 * Determines whether the year in the provided date is a leap year.
 */
function isLeapYear(date) {
  const year = date.getFullYear();
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

module.exports = {
  dateToTimestamp,
  getTime,
  getDayName,
  getNextFriday,
  getCountDaysInMonth,
  getCountDaysOnPeriod,
  isDateInPeriod,
  formatDate,
  getCountWeekendsInMonth,
  getWeekNumberByDate,
  getNextFridayThe13th,
  getQuarter,
  getWorkSchedule,
  isLeapYear,
};
