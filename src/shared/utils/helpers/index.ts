export * from './array';
export * from './object';
export * from './string';

export function cn(...classes: (string | undefined | boolean)[]) {
  return classes.filter(Boolean).join(' ');
}
