export * from './constants';

export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatHeight(height: number): string {
  const meters = height / 10;
  const feet = Math.floor(meters * 3.28084);
  const inches = Math.round((meters * 3.28084 - feet) * 12);
  return `${meters}m (${feet}'${inches}")`;
}

export function formatWeight(weight: number): string {
  const kg = weight / 10;
  const lbs = Math.round(kg * 2.20462);
  return `${kg}kg (${lbs} lbs)`;
}

export function getRandomPokemonId(): number {
  return Math.floor(Math.random() * 1025) + 1;
}

export function isValidPokemonId(id: number): boolean {
  return id >= 1 && id <= 1025;
}