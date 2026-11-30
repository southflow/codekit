export type TemperatureUnit =
  | 'kelvin'
  | 'celsius'
  | 'fahrenheit'
  | 'rankine'
  | 'delisle'
  | 'newton'
  | 'reaumur'
  | 'romer';

export const TEMPERATURE_UNITS: { id: TemperatureUnit; name: string; symbol: string }[] = [
  { id: 'kelvin', name: 'Kelvin', symbol: 'K' },
  { id: 'celsius', name: 'Celsius', symbol: '°C' },
  { id: 'fahrenheit', name: 'Fahrenheit', symbol: '°F' },
  { id: 'rankine', name: 'Rankine', symbol: '°R' },
  { id: 'delisle', name: 'Delisle', symbol: '°De' },
  { id: 'newton', name: 'Newton', symbol: '°N' },
  { id: 'reaumur', name: 'Réaumur', symbol: '°Ré' },
  { id: 'romer', name: 'Rømer', symbol: '°Rø' },
];

export function toCelsius(value: number, unit: TemperatureUnit): number {
  switch (unit) {
    case 'kelvin':
      return value - 273.15;
    case 'celsius':
      return value;
    case 'fahrenheit':
      return ((value - 32) * 5) / 9;
    case 'rankine':
      return (value * 5) / 9 - 273.15;
    case 'delisle':
      return 100 - (value * 2) / 3;
    case 'newton':
      return (value * 100) / 33;
    case 'reaumur':
      return (value * 5) / 4;
    case 'romer':
      return ((value - 7.5) * 40) / 21;
  }
}

export function fromCelsius(celsius: number, unit: TemperatureUnit): number {
  switch (unit) {
    case 'kelvin':
      return celsius + 273.15;
    case 'celsius':
      return celsius;
    case 'fahrenheit':
      return (celsius * 9) / 5 + 32;
    case 'rankine':
      return (celsius + 273.15) * 1.8;
    case 'delisle':
      return (100 - celsius) * 1.5;
    case 'newton':
      return celsius * 0.33;
    case 'reaumur':
      return celsius * 0.8;
    case 'romer':
      return (celsius * 21) / 40 + 7.5;
  }
}

export function convertTemperature(value: number, from: TemperatureUnit, to: TemperatureUnit): number {
  return fromCelsius(toCelsius(value, from), to);
}

export function formatTemperature(value: number): string {
  return String(Number(value.toFixed(2)));
}
