/** Reminder offsets a feed may carry. A fixed list keeps the number of cached feed variants small. */
export const ALARM_MINUTES = [15, 30, 60] as const;

export type AlarmMinutes = (typeof ALARM_MINUTES)[number];

export const ALARM_QUERY_PARAM = "alarm";

/** Reads the `alarm` query value; anything outside the fixed list means no reminder. */
export function parseAlarmMinutes(raw: string | null): AlarmMinutes | null {
  if (raw == null) return null;
  return ALARM_MINUTES.find((minutes) => String(minutes) === raw.trim()) ?? null;
}
