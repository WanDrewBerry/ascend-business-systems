
/**
 * Ascend Business Systems
 * Shared Content Moderation Utility
 *
 * Used by Contact and Careers forms and their API endpoints.
 *
 * This utility performs lightweight, rule-based moderation.
 * It does not modify, sanitize, or store submitted content.
 */

// Standard validation message
export const CONTENT_MODERATION_MESSAGE =
  "Please use appropriate and professional language in this field.";

// English profanity and explicit expressions
const ENGLISH_TERMS = [
  "fuck",
  "fucking",
  "fucked",
  "fucker",
  "motherfucker",
  "motherfucking",
  "shit",
  "bullshit",
  "asshole",
  "bitch",
  "bitches",
  "cunt",
  "dickhead",
  "cock sucker",
  "cocksucker",
  "whore",
  "slut",
  "porn",
  "pornography",
  "blowjob",
  "handjob"
];

// Filipino profanity and abusive expressions
const FILIPINO_TERMS = [
  "putang ina",
  "putangina",
  "puta",
  "tang ina",
  "tangina",
  "pakyu",
  "pak yu",
  "gago",
  "gaga",
  "ulol",
  "bobo",
  "tanga",
  "tarantado",
  "tarantada",
  "kantot",
  "kantutan"
];

// Common offensive slurs
const OFFENSIVE_TERMS = [
  "nigger",
  "nigga",
  "faggot",
  "kike"
];

// Explicitly recognized disguised profanity
const DISGUISED_PATTERNS = [
  /(?<![\p{L}\p{N}])f[\s.*_@-]*[u*][\s.*_@-]*c[\s.*_@-]*k(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])sh[i1!*]t(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])f[u*]ck(?:ing|er|ed)?(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])b[i1!*]tch(?![\p{L}\p{N}])/iu,
  /(?<![\p{L}\p{N}])put[a@]ng[\s._-]*[i1]n[a@](?![\p{L}\p{N}])/iu
];

/**
 * Escape special regular expression characters.
 */
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Compile word-boundary patterns once.
const BLOCKED_PATTERNS = [
  ...ENGLISH_TERMS,
  ...FILIPINO_TERMS,
  ...OFFENSIVE_TERMS
].map((term) => {
  const pattern = escapeRegExp(term).replace(/\s+/g, "\\s+");

  return new RegExp(
    `(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`,
    "iu"
  );
});

/**
 * Normalize text for moderation only.
 * The original submitted value remains unchanged.
 */
function normalizeContent(value) {
  return value
    .normalize("NFKC")
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Check whether a text value contains prohibited content.
 */
export function containsInappropriateContent(value) {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }

  const normalized = normalizeContent(value);

  return (
    BLOCKED_PATTERNS.some((pattern) => pattern.test(normalized)) ||
    DISGUISED_PATTERNS.some((pattern) => pattern.test(normalized))
  );
}

/**
 * Validate selected text fields.
 *
 * Only explicitly permitted field names are inspected.
 * Returns field identifiers without exposing matched words.
 */
export function validateContentFields(values, fields) {
  const invalidFields = [];

  if (!values || typeof values !== "object") {
    return {
      valid: false,
      invalidFields
    };
  }

  for (const field of fields) {
    if (containsInappropriateContent(values[field])) {
      invalidFields.push(field);
    }
  }

  return {
    valid: invalidFields.length === 0,
    invalidFields
  };
}
