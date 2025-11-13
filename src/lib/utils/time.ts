// src/lib/utils/time.ts
export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function getToday(): string {
  return formatDate(new Date());
}

export function isToday(date: string): boolean {
  return date.startsWith(getToday());
}
