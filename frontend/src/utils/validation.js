/**
 * QuickBaas.lk Official Input Validation & Normalization Utilities
 * Supports Sri Lankan (+94 / 0XX) phone numbers, RFC emails, and strong passwords.
 */

// Valid Sri Lankan Mobile Network Prefixes (70, 71, 72, 74, 75, 76, 77, 78)
// and Fixed-Line Area Codes (11, 21, 23, 24, 25, 26, 27, 31-38, 41, 45, 47, 51, 52, 54, 55, 57, 63, 65-67, 81, 91)
const SL_PHONE_REGEX =
  /^(?:\+94|94|0)(?:7[01245678]\d{7}|(?:11|21|23|24|25|26|27|31|32|33|34|35|36|37|38|41|45|47|51|52|54|55|57|63|65|66|67|81|91)\d{7})$/;

// Official Email Format Validation (requires valid local part, @, domain, and TLD >= 2 chars)
const OFFICIAL_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

/**
 * Validates a Sri Lankan phone number and normalizes it to +94XXXXXXXXX format.
 */
export function validateSriLankanPhone(rawPhone) {
  if (!rawPhone || typeof rawPhone !== "string") {
    return { isValid: false, normalized: "" };
  }

  // Strip spaces, dashes, and parentheses
  const cleaned = rawPhone.replace(/[\s\-()]/g, "");

  if (!SL_PHONE_REGEX.test(cleaned)) {
    return { isValid: false, normalized: "" };
  }

  let normalized = cleaned;
  if (normalized.startsWith("0")) {
    normalized = `+94${normalized.slice(1)}`;
  } else if (normalized.startsWith("94")) {
    normalized = `+${normalized}`;
  }

  return { isValid: true, normalized };
}

/**
 * Validates an email address.
 * @param {string} rawEmail
 * @param {{ required?: boolean }} options
 */
export function validateOfficialEmail(rawEmail, { required = true } = {}) {
  const trimmed = (rawEmail || "").trim().toLowerCase();

  if (!trimmed) {
    return {
      isValid: !required,
      normalized: "",
    };
  }

  if (trimmed.length > 254 || !OFFICIAL_EMAIL_REGEX.test(trimmed)) {
    return {
      isValid: false,
      normalized: trimmed,
    };
  }

  return {
    isValid: true,
    normalized: trimmed,
  };
}

/**
 * Validates a strong password:
 * - Minimum 8 characters
 * - At least 1 English letter (A-Z or a-z)
 * - At least 1 number (0-9)
 * - At least 1 special symbol (!@#$%^&* etc.)
 */
export function validateStrongPassword(password) {
  const value = password || "";
  const hasMinLength = value.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[^a-zA-Z0-9\s]/.test(value);

  return {
    isValid: hasMinLength && hasLetter && hasNumber && hasSymbol,
    checks: {
      hasMinLength,
      hasLetter,
      hasNumber,
      hasSymbol,
    },
  };
}