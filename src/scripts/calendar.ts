import solarLunar from 'solarlunar';

export type CalendarRegion = 'uk' | 'us' | 'cn';

export interface CalendarDay {
  year: number;
  month: number;
  day: number;
  inMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  holidays: string[];
  /** Chinese lunar date or solar term, only filled for the China region. */
  lunar?: string;
}

export interface MonthHoliday {
  day: number;
  names: string[];
}

export interface CalendarMonth {
  year: number;
  month: number;
  weeks: CalendarDay[][];
  holidays: MonthHoliday[];
}

export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

/** The calendar marks "today" in the selected region's time zone. */
export const REGION_TIME_ZONES: Record<CalendarRegion, string> = {
  uk: 'Europe/London',
  us: 'America/New_York',
  cn: 'Asia/Shanghai',
};

export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

type HolidayMap = Map<string, string[]>;

const pad = (value: number) => String(value).padStart(2, '0');
const dateKey = (year: number, month: number, day: number) => `${year}-${pad(month)}-${pad(day)}`;

function addHoliday(map: HolidayMap, year: number, month: number, day: number, name: string) {
  const key = dateKey(year, month, day);
  const names = map.get(key);
  if (!names) {
    map.set(key, [name]);
    return;
  }
  if (!names.includes(name)) names.push(name);
}

function addHolidayOffset(map: HolidayMap, year: number, month: number, day: number, offset: number, name: string) {
  const date = new Date(year, month - 1, day + offset);
  addHoliday(map, date.getFullYear(), date.getMonth() + 1, date.getDate(), name);
}

function easterSunday(year: number): { month: number; day: number } {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

function nthWeekday(year: number, month: number, weekday: number, n: number): number {
  const first = new Date(year, month - 1, 1);
  return 1 + ((weekday - first.getDay() + 7) % 7) + (n - 1) * 7;
}

function lastWeekday(year: number, month: number, weekday: number): number {
  const lastDay = new Date(year, month, 0).getDate();
  const last = new Date(year, month - 1, lastDay);
  return lastDay - ((last.getDay() - weekday + 7) % 7);
}

function ukHolidays(year: number): HolidayMap {
  const map: HolidayMap = new Map();

  const newYearDay = new Date(year, 0, 1).getDay();
  if (newYearDay === 6) addHoliday(map, year, 1, 3, "New Year's Day");
  else if (newYearDay === 0) addHoliday(map, year, 1, 2, "New Year's Day");
  else addHoliday(map, year, 1, 1, "New Year's Day");

  const easter = easterSunday(year);
  addHolidayOffset(map, year, easter.month, easter.day, -2, 'Good Friday');
  addHolidayOffset(map, year, easter.month, easter.day, 1, 'Easter Monday');

  addHoliday(map, year, 5, nthWeekday(year, 5, 1, 1), 'Early May bank holiday');
  addHoliday(map, year, 5, lastWeekday(year, 5, 1), 'Spring bank holiday');
  addHoliday(map, year, 8, lastWeekday(year, 8, 1), 'Summer bank holiday');

  const christmasDay = new Date(year, 11, 25).getDay();
  const boxingDay = new Date(year, 11, 26).getDay();

  if (christmasDay === 6) {
    addHoliday(map, year, 12, 27, 'Christmas Day');
    addHoliday(map, year, 12, 28, 'Boxing Day');
  } else if (christmasDay === 0) {
    addHoliday(map, year, 12, 26, 'Boxing Day');
    addHoliday(map, year, 12, 27, 'Christmas Day');
  } else if (boxingDay === 6) {
    addHoliday(map, year, 12, 25, 'Christmas Day');
    addHoliday(map, year, 12, 28, 'Boxing Day');
  } else {
    addHoliday(map, year, 12, 25, 'Christmas Day');
    addHoliday(map, year, 12, 26, 'Boxing Day');
  }

  return map;
}

function usHolidays(year: number): HolidayMap {
  const map: HolidayMap = new Map();
  const observed = (month: number, day: number, name: string) => {
    const date = new Date(year, month - 1, day);
    const weekday = date.getDay();
    if (weekday === 6) date.setDate(date.getDate() - 1);
    else if (weekday === 0) date.setDate(date.getDate() + 1);
    addHoliday(map, year, date.getMonth() + 1, date.getDate(), name);
  };

  observed(1, 1, "New Year's Day");
  addHoliday(map, year, 1, nthWeekday(year, 1, 1, 3), 'Martin Luther King Jr. Day');
  addHoliday(map, year, 2, nthWeekday(year, 2, 1, 3), "Washington's Birthday");
  addHoliday(map, year, 5, lastWeekday(year, 5, 1), 'Memorial Day');
  observed(6, 19, 'Juneteenth');
  observed(7, 4, 'Independence Day');
  addHoliday(map, year, 9, nthWeekday(year, 9, 1, 1), 'Labor Day');
  addHoliday(map, year, 10, nthWeekday(year, 10, 1, 2), 'Columbus Day');
  observed(11, 11, 'Veterans Day');
  addHoliday(map, year, 11, nthWeekday(year, 11, 4, 4), 'Thanksgiving Day');
  observed(12, 25, 'Christmas Day');

  return map;
}

function cnHolidays(year: number): HolidayMap {
  const map: HolidayMap = new Map();
  addHoliday(map, year, 1, 1, "New Year's Day");
  addHoliday(map, year, 5, 1, 'Labour Day');
  addHoliday(map, year, 10, 1, 'National Day');

  for (let month = 1; month <= 12; month++) {
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      let lunar;
      try {
        lunar = solarLunar.solar2lunar(year, month, day);
      } catch {
        continue;
      }
      if (!lunar) continue;

      if (lunar.isTerm && lunar.term === '清明') {
        addHoliday(map, year, month, day, 'Qingming Festival');
        continue;
      }
      if (lunar.isLeap) continue;

      if (lunar.lMonth === 1 && lunar.lDay === 1) addHoliday(map, year, month, day, 'Spring Festival');
      else if (lunar.lMonth === 5 && lunar.lDay === 5) addHoliday(map, year, month, day, 'Dragon Boat Festival');
      else if (lunar.lMonth === 8 && lunar.lDay === 15) addHoliday(map, year, month, day, 'Mid-Autumn Festival');
    }
  }

  return map;
}

const holidayCache = new Map<string, HolidayMap>();

function lunarLabel(year: number, month: number, day: number): string | undefined {
  let info;
  try {
    info = solarLunar.solar2lunar(year, month, day);
  } catch {
    return undefined;
  }
  if (!info) return undefined;

  if (info.isTerm && info.term) return info.term;
  if (info.lDay === 1) {
    const monthName = info.monthCn;
    return info.isLeap && !monthName.startsWith('闰') ? `闰${monthName}` : monthName;
  }
  return info.dayCn;
}

function getHolidayMap(year: number, region: CalendarRegion): HolidayMap {
  const key = `${region}:${year}`;
  const cached = holidayCache.get(key);
  if (cached) return cached;

  const map = region === 'uk' ? ukHolidays(year) : region === 'us' ? usHolidays(year) : cnHolidays(year);
  holidayCache.set(key, map);
  return map;
}

export function todayInRegion(region: CalendarRegion, now: Date = new Date()): CalendarDate {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: REGION_TIME_ZONES[region],
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return { year: read('year'), month: read('month'), day: read('day') };
}

export function buildMonth(
  year: number,
  month: number,
  region: CalendarRegion,
  now: Date = new Date(),
): CalendarMonth {
  const today = todayInRegion(region, now);
  const first = new Date(year, month - 1, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7;
  const todayKey = dateKey(today.year, today.month, today.day);

  const days: CalendarDay[] = [];
  for (let index = 0; index < cellCount; index++) {
    const cell = new Date(year, month - 1, 1 - offset + index);
    const cellYear = cell.getFullYear();
    const cellMonth = cell.getMonth() + 1;
    const cellDay = cell.getDate();

    days.push({
      year: cellYear,
      month: cellMonth,
      day: cellDay,
      inMonth: cellYear === year && cellMonth === month,
      isToday: dateKey(cellYear, cellMonth, cellDay) === todayKey,
      isWeekend: cell.getDay() === 0 || cell.getDay() === 6,
      holidays: getHolidayMap(cellYear, region).get(dateKey(cellYear, cellMonth, cellDay)) ?? [],
      lunar: region === 'cn' ? lunarLabel(cellYear, cellMonth, cellDay) : undefined,
    });
  }

  const weeks: CalendarDay[][] = [];
  for (let index = 0; index < days.length; index += 7) weeks.push(days.slice(index, index + 7));

  return {
    year,
    month,
    weeks,
    holidays: days
      .filter((day) => day.inMonth && day.holidays.length > 0)
      .map((day) => ({ day: day.day, names: day.holidays })),
  };
}
