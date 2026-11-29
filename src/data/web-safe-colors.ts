export interface WebSafeColor {
  hex: string;
  r: number;
  g: number;
  b: number;
}

export interface WebSafeTab {
  id: string;
  label: string;
  caption: string;
  colors: WebSafeColor[];
}

const LEVELS_6 = [0, 51, 102, 153, 204, 255];
const EARTH = [51, 102, 153, 204];
const SOFT = [102, 153, 204, 255];

const makeColor = (r: number, g: number, b: number): WebSafeColor => ({
  r,
  g,
  b,
  hex: '#' + [r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('').toUpperCase(),
});

const greenBlue = () => {
  const colors: WebSafeColor[] = [];
  for (const g of LEVELS_6) for (const b of LEVELS_6) colors.push(makeColor(0, g, b));
  return colors;
};

const redBlue = () => {
  const colors: WebSafeColor[] = [];
  for (const r of LEVELS_6) for (const b of LEVELS_6) colors.push(makeColor(r, 0, b));
  return colors;
};

const redGreen = () => {
  const colors: WebSafeColor[] = [];
  for (const r of LEVELS_6) for (const g of LEVELS_6) colors.push(makeColor(r, g, 0));
  return colors;
};

const earthTones = () => {
  const colors: WebSafeColor[] = [];
  for (const r of EARTH) for (const g of EARTH) for (const b of EARTH) colors.push(makeColor(r, g, b));
  return colors;
};

const softColors = () => {
  const colors: WebSafeColor[] = [];
  for (const r of SOFT) for (const g of SOFT) for (const b of SOFT) colors.push(makeColor(r, g, b));
  return colors;
};

const grayscale = () => {
  const colors: WebSafeColor[] = [];
  for (let value = 0; value <= 255; value += 17) colors.push(makeColor(value, value, value));
  return colors;
};

export const webSafeTabs: WebSafeTab[] = [
  { id: 'green-blue', label: 'Green / Blue', caption: 'Red fixed at 0', colors: greenBlue() },
  { id: 'red-blue', label: 'Red / Blue', caption: 'Green fixed at 0', colors: redBlue() },
  { id: 'red-green', label: 'Red / Green', caption: 'Blue fixed at 0', colors: redGreen() },
  { id: 'earth', label: 'Earth Tones', caption: 'Muted levels 51, 102, 153, 204', colors: earthTones() },
  { id: 'soft', label: 'Soft Colors', caption: 'Light levels 102, 153, 204, 255', colors: softColors() },
  { id: 'gray', label: 'Grayscale', caption: 'Neutral steps of 17', colors: grayscale() },
];
