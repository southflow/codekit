export interface Unit {
  id: string;
  name: string;
  factor: number; // multiply by this to get the base unit value
}

export interface UnitCategory {
  id: string;
  name: string;
  /** Linear categories use `factor`; temperature is special-cased. */
  type?: 'temperature';
  units: Unit[];
}

export const categories: UnitCategory[] = [
  {
    id: 'length',
    name: 'Length',
    units: [
      { id: 'mm', name: 'Millimetre (mm)', factor: 0.001 },
      { id: 'cm', name: 'Centimetre (cm)', factor: 0.01 },
      { id: 'm', name: 'Metre (m)', factor: 1 },
      { id: 'km', name: 'Kilometre (km)', factor: 1000 },
      { id: 'in', name: 'Inch (in)', factor: 0.0254 },
      { id: 'ft', name: 'Foot (ft)', factor: 0.3048 },
      { id: 'yd', name: 'Yard (yd)', factor: 0.9144 },
      { id: 'mi', name: 'Mile (mi)', factor: 1609.344 },
      { id: 'nmi', name: 'Nautical mile (nmi)', factor: 1852 },
    ],
  },
  {
    id: 'weight',
    name: 'Weight / Mass',
    units: [
      { id: 'mg', name: 'Milligram (mg)', factor: 0.001 },
      { id: 'g', name: 'Gram (g)', factor: 1 },
      { id: 'kg', name: 'Kilogram (kg)', factor: 1000 },
      { id: 't', name: 'Tonne (t)', factor: 1_000_000 },
      { id: 'oz', name: 'Ounce (oz)', factor: 28.349523125 },
      { id: 'lb', name: 'Pound (lb)', factor: 453.59237 },
      { id: 'st', name: 'Stone (st)', factor: 6350.29318 },
    ],
  },
  {
    id: 'temperature',
    name: 'Temperature',
    type: 'temperature',
    units: [
      { id: 'c', name: 'Celsius (°C)', factor: 1 },
      { id: 'f', name: 'Fahrenheit (°F)', factor: 1 },
      { id: 'k', name: 'Kelvin (K)', factor: 1 },
      { id: 'r', name: 'Rankine (°R)', factor: 1 },
    ],
  },
  {
    id: 'area',
    name: 'Area',
    units: [
      { id: 'mm2', name: 'Square millimetre (mm²)', factor: 1e-6 },
      { id: 'cm2', name: 'Square centimetre (cm²)', factor: 1e-4 },
      { id: 'm2', name: 'Square metre (m²)', factor: 1 },
      { id: 'km2', name: 'Square kilometre (km²)', factor: 1e6 },
      { id: 'ha', name: 'Hectare (ha)', factor: 10_000 },
      { id: 'in2', name: 'Square inch (in²)', factor: 0.00064516 },
      { id: 'ft2', name: 'Square foot (ft²)', factor: 0.09290304 },
      { id: 'yd2', name: 'Square yard (yd²)', factor: 0.83612736 },
      { id: 'ac', name: 'Acre (ac)', factor: 4046.8564224 },
      { id: 'mi2', name: 'Square mile (mi²)', factor: 2_589_988.110336 },
    ],
  },
  {
    id: 'volume',
    name: 'Volume',
    units: [
      { id: 'ml', name: 'Millilitre (mL)', factor: 0.001 },
      { id: 'l', name: 'Litre (L)', factor: 1 },
      { id: 'm3', name: 'Cubic metre (m³)', factor: 1000 },
      { id: 'in3', name: 'Cubic inch (in³)', factor: 0.016387064 },
      { id: 'ft3', name: 'Cubic foot (ft³)', factor: 28.316846592 },
      { id: 'yd3', name: 'Cubic yard (yd³)', factor: 764.554857984 },
      { id: 'gal', name: 'US gallon (gal)', factor: 3.785411784 },
      { id: 'floz', name: 'US fluid ounce (fl oz)', factor: 0.0295735295625 },
    ],
  },
  {
    id: 'speed',
    name: 'Speed',
    units: [
      { id: 'ms', name: 'Metre / second (m/s)', factor: 1 },
      { id: 'kmh', name: 'Kilometre / hour (km/h)', factor: 1 / 3.6 },
      { id: 'mph', name: 'Mile / hour (mph)', factor: 0.44704 },
      { id: 'kn', name: 'Knot (kn)', factor: 1852 / 3600 },
      { id: 'fts', name: 'Foot / second (ft/s)', factor: 0.3048 },
    ],
  },
  {
    id: 'time',
    name: 'Time',
    units: [
      { id: 'ms', name: 'Millisecond (ms)', factor: 0.001 },
      { id: 's', name: 'Second (s)', factor: 1 },
      { id: 'min', name: 'Minute (min)', factor: 60 },
      { id: 'h', name: 'Hour (h)', factor: 3600 },
      { id: 'd', name: 'Day (d)', factor: 86_400 },
      { id: 'week', name: 'Week', factor: 604_800 },
    ],
  },
  {
    id: 'data',
    name: 'Data Storage',
    units: [
      { id: 'b', name: 'Byte (B)', factor: 1 },
      { id: 'kb', name: 'Kilobyte (KB)', factor: 1000 },
      { id: 'mb', name: 'Megabyte (MB)', factor: 1_000_000 },
      { id: 'gb', name: 'Gigabyte (GB)', factor: 1_000_000_000 },
      { id: 'tb', name: 'Terabyte (TB)', factor: 1_000_000_000_000 },
      { id: 'kib', name: 'Kibibyte (KiB)', factor: 1024 },
      { id: 'mib', name: 'Mebibyte (MiB)', factor: 1048576 },
      { id: 'gib', name: 'Gibibyte (GiB)', factor: 1073741824 },
      { id: 'tib', name: 'Tebibyte (TiB)', factor: 1099511627776 },
    ],
  },
  {
    id: 'angle',
    name: 'Angle',
    units: [
      { id: 'deg', name: 'Degree (°)', factor: 1 },
      { id: 'rad', name: 'Radian (rad)', factor: 180 / Math.PI },
      { id: 'grad', name: 'Gradian (grad)', factor: 0.9 },
      { id: 'turn', name: 'Turn', factor: 360 },
    ],
  },
];

function celsiusFrom(value: number, unit: string): number {
  switch (unit) {
    case 'c': return value;
    case 'f': return (value - 32) * (5 / 9);
    case 'k': return value - 273.15;
    case 'r': return (value - 491.67) * (5 / 9);
    default: throw new Error(`Unknown temperature unit: ${unit}`);
  }
}

function celsiusTo(value: number, unit: string): number {
  switch (unit) {
    case 'c': return value;
    case 'f': return value * (9 / 5) + 32;
    case 'k': return value + 273.15;
    case 'r': return (value + 273.15) * (9 / 5);
    default: throw new Error(`Unknown temperature unit: ${unit}`);
  }
}

export function convert(category: UnitCategory, from: string, to: string, value: number): number {
  if (category.type === 'temperature') {
    return celsiusTo(celsiusFrom(value, from), to);
  }
  const fromUnit = category.units.find((u) => u.id === from);
  const toUnit = category.units.find((u) => u.id === to);
  if (!fromUnit || !toUnit) throw new Error('Unknown unit');
  return (value * fromUnit.factor) / toUnit.factor;
}

export function getCategory(id: string): UnitCategory | undefined {
  return categories.find((c) => c.id === id);
}
