/** Pad s on the left to width n. */
export function kitPad(s: string, n: number): string {
  return s.padStart(n);
}

/** Wrap s in brackets. */
export function kitWrap(s: string): string {
  return "[" + s + "]";
}

/** Trim spaces. */
export function kitTrim(s: string): string {
  return s.trim();
}
