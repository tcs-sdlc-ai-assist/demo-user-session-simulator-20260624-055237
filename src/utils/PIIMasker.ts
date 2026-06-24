import { DemoUser, MaskedDemoUser } from '../data/demoUsers';

/**
 * Masks a username by showing only the first and last character, rest as asterisks.
 * Example: "alice.johnson" -> "a***********n"
 */
function maskUsername(username: string): string {
  if (!username || username.length < 2) return '****';
  return (
    username[0] +
    '*'.repeat(username.length - 2) +
    username[username.length - 1]
  );
}

/**
 * Masks an email address, showing only the first character and domain.
 * Example: "alice.johnson@example.com" -> "a*****@example.com"
 */
function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '****@****';
  return (
    local[0] +
    '*'.repeat(Math.max(local.length - 1, 1)) +
    '@' +
    domain
  );
}

/**
 * Masks a phone number, showing only the last 2 digits.
 * Example: "+1-555-123-4561" -> "+*-***-***-**61"
 */
function maskPhone(phone?: string): string | undefined {
  if (!phone) return undefined;
  // Remove non-digits for masking, keep formatting
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 2) return '*'.repeat(phone.length);
  const masked = phone.replace(/\d/g, (char, idx) => {
    // Show last 2 digits
    if (idx >= phone.length - 2) return char;
    return '*';
  });
  // If masking failed, fallback to last 2 digits only
  if (!/\d{2}$/.test(masked)) {
    return '*'.repeat(phone.length - 2) + phone.slice(-2);
  }
  return masked;
}

/**
 * Masks all PII fields in a DemoUser object.
 * @param user DemoUser
 * @returns MaskedDemoUser
 */
export function maskPII(user: DemoUser): MaskedDemoUser {
  return {
    id: user.id,
    displayName: user.displayName,
    maskedUsername: maskUsername(user.username),
    maskedEmail: maskEmail(user.email),
    maskedPhone: maskPhone(user.phone),
  };
}

/**
 * Masks all PII fields in a loggable object.
 * Recursively traverses the object and masks known PII fields.
 * @param obj Any object
 * @returns Object with masked PII fields
 */
export function maskPIIInLog<T extends object>(obj: T): T {
  const piiFields = ['username', 'email', 'phone', 'maskedUsername', 'maskedEmail', 'maskedPhone'];
  const maskers: Record<string, (val: string) => string | undefined> = {
    username: maskUsername,
    email: maskEmail,
    phone: maskPhone,
    maskedUsername: maskUsername,
    maskedEmail: maskEmail,
    maskedPhone: maskPhone,
  };

  function maskRecursive(val: any): any {
    if (Array.isArray(val)) {
      return val.map(maskRecursive);
    }
    if (val && typeof val === 'object') {
      const masked: any = {};
      for (const key of Object.keys(val)) {
        if (piiFields.includes(key) && typeof val[key] === 'string') {
          masked[key] = maskers[key](val[key]);
        } else {
          masked[key] = maskRecursive(val[key]);
        }
      }
      return masked;
    }
    return val;
  }

  return maskRecursive(obj);
}