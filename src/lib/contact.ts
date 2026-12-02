import { emailHref, safeWebUrl } from './links.ts';

export type ContactFormInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

export type ContactSubmitResult =
  | {
      ok: false;
      status: 'validation_error';
      errors: ContactFormErrors;
      message: string;
    }
  | {
      ok: false;
      status: 'error';
      message: string;
    }
  | {
      ok: true;
      status: 'sent';
      mode: 'endpoint' | 'mailto';
      mailtoUrl?: string;
      message: string;
    };

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 80;
export const EMAIL_MAX_LENGTH = 120;
export const SUBJECT_MAX_LENGTH = 120;
export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 2000;

/**
 * Strips control characters and normalizes whitespace.
 * Header fields (name, email, subject) are strictly single-line to prevent CRLF injection.
 */
export function sanitizeContactInput(input: ContactFormInput): ContactFormInput {
  const cleanSingleLine = (value: string) =>
    value
      .replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const cleanMultiLine = (value: string) =>
    value
      .replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
      .trim();

  return {
    name: cleanSingleLine(input.name ?? ''),
    email: cleanSingleLine(input.email ?? ''),
    subject: cleanSingleLine(input.subject ?? ''),
    message: cleanMultiLine(input.message ?? ''),
  };
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const rawName = input.name ?? '';
  const rawEmail = input.email ?? '';
  const rawSubject = input.subject ?? '';
  const rawMessage = input.message ?? '';

  // Reject header-injection or control characters in single-line fields
  if (/[\r\n\u0000-\u001f\u007f]/.test(rawName)) {
    errors.name = 'Name cannot contain line breaks or control characters.';
  } else {
    const name = rawName.trim();
    if (!name) {
      errors.name = 'Please enter your full name.';
    } else if (name.length < NAME_MIN_LENGTH) {
      errors.name = `Name must be at least ${NAME_MIN_LENGTH} characters.`;
    } else if (name.length > NAME_MAX_LENGTH) {
      errors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
    }
  }

  if (/[\r\n\u0000-\u001f\u007f]/.test(rawEmail)) {
    errors.email = 'Email address cannot contain line breaks or control characters.';
  } else {
    const email = rawEmail.trim();
    if (!email) {
      errors.email = 'Please enter your email address.';
    } else if (email.length > EMAIL_MAX_LENGTH) {
      errors.email = `Email must be ${EMAIL_MAX_LENGTH} characters or fewer.`;
    } else if (!emailHref(email)) {
      errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }
  }

  if (/[\r\n\u0000-\u001f\u007f]/.test(rawSubject)) {
    errors.subject = 'Subject cannot contain line breaks or control characters.';
  } else {
    const subject = rawSubject.trim();
    if (subject.length > SUBJECT_MAX_LENGTH) {
      errors.subject = `Subject must be ${SUBJECT_MAX_LENGTH} characters or fewer.`;
    }
  }

  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(rawMessage)) {
    errors.message = 'Message contains unsupported control characters.';
  } else {
    const message = rawMessage.replace(/\r\n?/g, '\n').trim();
    if (!message) {
      errors.message = 'Please enter a message.';
    } else if (message.length < MESSAGE_MIN_LENGTH) {
      errors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`;
    } else if (message.length > MESSAGE_MAX_LENGTH) {
      errors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Resolves a safe submission endpoint:
 * - Same-origin relative API paths starting with `/` (excluding `//`, `\`, `..`, or `:`)
 * - Explicit HTTPS URLs validated through `safeWebUrl`
 */
export function resolveContactEndpoint(rawEndpoint?: string): string | undefined {
  const envEndpoint = (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_CONTACT_ENDPOINT;
  const candidate = (rawEndpoint !== undefined ? rawEndpoint : envEndpoint)?.trim();
  if (!candidate || /[\u0000-\u0020\u007f]/.test(candidate)) {
    return undefined;
  }

  if (candidate.startsWith('/')) {
    if (
      candidate.startsWith('//') ||
      candidate.includes('\\') ||
      candidate.includes('..') ||
      candidate.includes(':')
    ) {
      return undefined;
    }
    return candidate;
  }

  return safeWebUrl(candidate);
}

/**
 * Constructs an injection-safe mailto URL with URI-encoded subject and body parameters.
 */
export function buildSafeMailtoUrl(
  recipientEmail: string,
  input: ContactFormInput,
): string | undefined {
  const baseHref = emailHref(recipientEmail);
  if (!baseHref) return undefined;

  const clean = sanitizeContactInput(input);
  const subjectLine = clean.subject || `Portfolio Inquiry from ${clean.name}`;
  const bodyLines = [`Name: ${clean.name}`, `Email: ${clean.email}`, '', clean.message].join(
    '\r\n',
  );

  return `${baseHref}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyLines)}`;
}

export async function submitContactForm(
  input: ContactFormInput,
  options?: {
    endpoint?: string;
    recipientEmail?: string;
    fetchImpl?: typeof fetch;
    onMailtoFallback?: (mailtoUrl: string) => void;
  },
): Promise<ContactSubmitResult> {
  const validation = validateContactForm(input);
  if (!validation.valid) {
    return {
      ok: false,
      status: 'validation_error',
      errors: validation.errors,
      message: 'Please correct the highlighted fields before sending.',
    };
  }

  const sanitized = sanitizeContactInput(input);
  const payload = {
    name: sanitized.name,
    email: sanitized.email,
    subject: sanitized.subject || `Portfolio Inquiry from ${sanitized.name}`,
    message: sanitized.message,
  };

  const endpoint = resolveContactEndpoint(options?.endpoint);
  if (endpoint) {
    const fetchFn = options?.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined);
    if (!fetchFn) {
      return {
        ok: false,
        status: 'error',
        message: 'Network client is unavailable in this environment.',
      };
    }

    try {
      const response = await fetchFn(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        return {
          ok: false,
          status: 'error',
          message: `Unable to send your message right now (HTTP ${response.status}). Please try again or email directly.`,
        };
      }

      return {
        ok: true,
        status: 'sent',
        mode: 'endpoint',
        message: 'Thank you — your message has been sent. I will get back to you soon.',
      };
    } catch {
      return {
        ok: false,
        status: 'error',
        message:
          'Network error while sending your message. Please check your connection or use direct email.',
      };
    }
  }

  const recipient = options?.recipientEmail ?? 'lawrenceramirez626@gmail.com';
  const mailtoUrl = buildSafeMailtoUrl(recipient, sanitized);
  if (!mailtoUrl) {
    return {
      ok: false,
      status: 'error',
      message: 'Unable to prepare email draft. Please copy the email address directly.',
    };
  }

  if (options?.onMailtoFallback) {
    options.onMailtoFallback(mailtoUrl);
  } else if (
    typeof window !== 'undefined' &&
    typeof window.location?.assign === 'function' &&
    !(typeof navigator !== 'undefined' && navigator.webdriver)
  ) {
    window.location.assign(mailtoUrl);
  }

  return {
    ok: true,
    status: 'sent',
    mode: 'mailto',
    mailtoUrl,
    message:
      'Thank you — your message was validated and a pre-filled email draft is ready to send.',
  };
}
