/**
 * Drops the maintenance-only caveat from shared content at render time.
 * Remove this once the caveat is deleted from src/content.ts.
 */
const CAVEAT = /\s*This coverage applies to maintenance only\./gi;

export function withoutMaintenanceCaveat(text: string) {
  return text.replace(CAVEAT, "").trim();
}
