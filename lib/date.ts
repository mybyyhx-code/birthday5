export const DEFAULT_UNLOCK_DATE = "2026-07-21T00:00:00+08:00";

export function getUnlockDate() {
  return new Date(process.env.UNLOCK_DATE || DEFAULT_UNLOCK_DATE);
}

export function isUnlocked(now = new Date()) {
  return now.getTime() >= getUnlockDate().getTime();
}

export function daysUntilUnlock(now = new Date()) {
  const diff = getUnlockDate().getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / 86_400_000));
}

export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(value));
}
