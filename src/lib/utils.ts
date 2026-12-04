export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(' ');
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}
