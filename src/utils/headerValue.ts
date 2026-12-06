/**
 * Guards for values placed into outgoing HTTP headers (CWE-113).
 * Values that originate from HTTP responses or stored configuration must not
 * carry CR/LF or other control characters.
 */

const UNSAFE_HEADER_CHARS = /[\x00-\x08\x0A-\x1F\x7F]/;

/**
 * Returns the value unchanged when it is safe to use as an HTTP header value.
 * Throws when it is not a string, is empty, or contains CR/LF or other control characters.
 */
export function safeHeaderValue(value: unknown, headerName: string): string {
  if (typeof value !== 'string' || value.length === 0 || UNSAFE_HEADER_CHARS.test(value)) {
    throw new Error(`Invalid value for HTTP header ${headerName}`);
  }
  return value;
}
