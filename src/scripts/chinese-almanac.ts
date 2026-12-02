import { Solar } from 'lunar-javascript';

export interface ChineseAlmanac {
  lunarDate: string;
  ganZhi: string;
  dayOfficer: string;
  dutyGod: string;
  lunarMansion: string;
  suitable: string[];
  avoid: string[];
  clash: string;
  shaDirection: string;
  joyDirection: string;
  wealthDirection: string;
  blessingDirection: string;
}

/** Traditional almanac data from the 6tail lunar-javascript rule set. */
export function getChineseAlmanac(year: number, month: number, day: number): ChineseAlmanac | null {
  if (year < 1900 || year > 2100) return null;

  const lunar = Solar.fromYmd(year, month, day).getLunar();
  return {
    lunarDate: lunar.toString(),
    ganZhi: `${lunar.getYearInGanZhi()}年 ${lunar.getMonthInGanZhi()}月 ${lunar.getDayInGanZhi()}日`,
    dayOfficer: `${lunar.getZhiXing()}日`,
    dutyGod: `${lunar.getDayTianShen()} · ${lunar.getDayTianShenType()} · ${lunar.getDayTianShenLuck()}`,
    lunarMansion: `${lunar.getXiu()}宿 · ${lunar.getXiuLuck()}`,
    suitable: lunar.getDayYi(),
    avoid: lunar.getDayJi(),
    clash: lunar.getDayChongDesc(),
    shaDirection: lunar.getDaySha(),
    joyDirection: lunar.getDayPositionXiDesc(),
    wealthDirection: lunar.getDayPositionCaiDesc(),
    blessingDirection: lunar.getDayPositionFuDesc(),
  };
}
