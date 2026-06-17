const TAG_PATTERN = /<\/?[^>]+(>|$)/g;
const SCRIPT_PATTERN = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeText(value: unknown) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(SCRIPT_PATTERN, "")
    .replace(TAG_PATTERN, "")
    .replace(CONTROL_CHARS, "")
    .trim();
}
