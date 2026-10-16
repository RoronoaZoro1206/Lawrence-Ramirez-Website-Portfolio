/** Content destinations must be explicit HTTPS URLs, never executable schemes. */
export function safeWebUrl(value?: string): string | undefined {
  if (!value || /[\u0000-\u0020\u007f]/.test(value)) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** A plain address only; content cannot append mail headers or a message body. */
export function emailHref(value?: string): string | undefined {
  if (!value || !/^[a-zA-Z0-9.!#$&'*+/=_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(value))
    return undefined;
  return `mailto:${value}`;
}
