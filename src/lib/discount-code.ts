/**
 * Short links for people who recommend FXVDS: fxvds.com/go/marco20 (Tjasa, 26 Dec 2026).
 * The middleware turns them into /en?code=MARCO20 or /de?code=MARCO20, and every buy button passes the code on to Stripe.
 * There is no list of codes here: a new code in Stripe has its link right away, without a new publish.
 * The code stays only in the address of the page. No cookie, no storage in the browser.
 */
const PATTERN = /^[A-Z0-9]{3,24}$/;

/** "marco20" → "MARCO20"; anything that can't be a code → null. */
export function cleanCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').trim().toUpperCase();
  return PATTERN.test(code) ? code : null;
}

export const codeFromSearch = (search: string) => cleanCode(new URLSearchParams(search).get('code'));

/** /go/marco20 and /de/go/marco20 → the code (null when it can't be one); undefined when it is another page. */
export function codeFromPath(pathname: string): string | null | undefined {
  const m = pathname.match(/^(?:\/(?:en|de))?\/go(?:\/([^/]*))?\/?$/i);
  if (!m) return undefined;
  try {
    return cleanCode(decodeURIComponent(m[1] ?? ''));
  } catch {
    return null;
  }
}
