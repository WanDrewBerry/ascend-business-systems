export const CONTACT_LIMITS = Object.freeze({
    fullName: 150,
    email: 254,
    contactNumber: 16,
    country: 150,
    serviceNeeded: 200,
    specificRequirements: 2000,
    engagementType: 100,
    projectDetails: 5000,
    inquirySource: 150
});

export const CAREERS_LIMITS = Object.freeze({
    fullName: 150,
    email: 254,
    phone: 16,
    country: 150,
    currentRole: 150,
    experience: 500,
    primaryExpertise: 500,
    customExpertise: 150,
    position: 500,
    customPosition: 150,
    otherSkills: 500,
    linkedin: 2048,
    portfolio: 2048,
    availability: 150,
    currency: 500,
    summary: 3000,
    notes: 2000
});

export const FORM_LIMITS = Object.freeze({
    search: 100,
    resumeFilename: 255,
    resumeBytes: 5 * 1024 * 1024,
    minWeeklyHours: 1,
    maxWeeklyHours: 168
});

export function validateTextFields(data, limits, required = []) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return { valid: false, field: null };
    }

    for (const [field, max] of Object.entries(limits)) {
        const value = data[field];

        if (value == null && !required.includes(field)) {
            continue;
        }

        if (
            typeof value !== "string" ||
            value.length > max ||
            (required.includes(field) && !value.trim())
        ) {
            return { valid: false, field };
        }
    }

    return { valid: true, field: null };
}

export function isValidEmail(value) {
    return typeof value === "string" &&
        value.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value) {
    return value === "" ||
        (typeof value === "string" &&
        /^\+[1-9]\d{6,14}$/.test(value));
}

export function isValidProfileUrl(value) {
    if (value === "") return true;

    if (
        typeof value !== "string" ||
        value.length > 2048 ||
        /[\s\\]/.test(value) ||
        Array.from(value).some(char =>
            char.charCodeAt(0) < 32 ||
            char.charCodeAt(0) === 127
        )
    ) return false;

    try {
        const url = new URL(value);

        return ["http:", "https:"].includes(url.protocol) &&
            Boolean(url.hostname) &&
            !url.username &&
            !url.password;
    } catch {
        return false;
    }
}
