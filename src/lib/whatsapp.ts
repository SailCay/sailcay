/**
 * WhatsApp contact helpers for the frontend-only template.
 *
 * `brand.whatsapp` in store.config.ts accepts either a phone number in any
 * common format (e.g. "+86 138 0000 0000") or a full `https://wa.me/...`
 * / `https://api.whatsapp.com/...` link. Leave it empty to hide every
 * WhatsApp entry point on the site.
 */

const WHATSAPP_HOSTS = /(^|\.)(wa\.me|whatsapp\.com)$/i;

export function buildWhatsAppUrl(
  value: string | null | undefined,
  text?: string,
): string | null {
  const raw = value?.trim() ?? "";
  if (!raw) return null;

  let base: string;
  if (/^https?:\/\//i.test(raw)) {
    try {
      const url = new URL(raw);
      if (!WHATSAPP_HOSTS.test(url.hostname)) return null;
      base = url.toString();
    } catch {
      return null;
    }
  } else {
    const digits = raw.replace(/\D/g, "");
    if (digits.length < 6) return null;
    base = `https://wa.me/${digits}`;
  }

  const message = text?.trim();
  if (!message) return base;

  try {
    const url = new URL(base);
    url.searchParams.set("text", message);
    return url.toString();
  } catch {
    return base;
  }
}

export function whatsappDisplayLabel(
  value: string | null | undefined,
  fallbackLabel: string,
): string {
  const raw = value?.trim() ?? "";
  if (!raw) return "";
  return /^https?:\/\//i.test(raw) ? fallbackLabel : raw;
}
