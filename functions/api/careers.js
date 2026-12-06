import { validateCareerSelections } from "../../shared/formSelections.js";
// Cloudflare Pages Function: /api/careers
import { validateContentFields, containsInappropriateContent } from "../../shared/contentModeration.js";
import {
    CAREERS_LIMITS,
    FORM_LIMITS,
    validateTextFields,
    isValidEmail,
    isValidPhone,
    isValidProfileUrl
} from "../../shared/formValidation.js";

const MAX = 7400000;
const HOSTS = new Set(['ascendbusinesssystems.com', 'www.ascendbusinesssystems.com']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function reply(status, body) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff'
        }
    });
}

export async function onRequest({ request, env }) {
    if (request.method !== 'POST')
        return reply(405, { ok: false, code: 'METHOD_NOT_ALLOWED' });

    const requestUrl = new URL(request.url);
    const host = requestUrl.hostname;

    const isLocal =
        env.LOCAL_TEST_MODE === 'true' &&
        ['localhost', '127.0.0.1'].includes(host) &&
        [
            '1x0000000000000000000000000000000AA',
            '2x0000000000000000000000000000000AA'
        ].includes(env.TURNSTILE_SECRET_KEY);

    if (
        (!HOSTS.has(host) && !isLocal) ||
        request.headers.get('Origin') !== requestUrl.origin
    ) {
        return reply(403, { ok: false, code: 'FORBIDDEN' });
    }

    if (!env.TURNSTILE_SECRET_KEY || !env.RECRUITMENT_API_SECRET || !env.RECRUITMENT_API_URL)
        return reply(503, { ok: false, code: 'UNAVAILABLE' });

    if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || ''))
        return reply(415, { ok: false, code: 'INVALID_REQUEST' });

    if (Number(request.headers.get('Content-Length')) > MAX)
        return reply(413, { ok: false, code: 'TOO_LARGE' });

    // Diagnostic stage tracking
    let stage = 'READ_REQUEST';

    try {
        const reader = request.body.getReader();
        const decoder = new TextDecoder('utf-8', { fatal: true });
        let size = 0, raw = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            size += value.byteLength;

            if (size > MAX) {
                await reader.cancel();
                return reply(413, { ok: false, code: 'TOO_LARGE' });
            }

            raw += decoder.decode(value, { stream: true });
        }

        raw += decoder.decode();

        let body;

        try {
            body = JSON.parse(raw);
        } catch {
            return reply(400, { ok: false, code: 'INVALID_REQUEST' });
        }

        const { submissionId, application, turnstileToken } = body || {};

        if (
            typeof submissionId !== 'string' ||
            !UUID.test(submissionId) ||
            !application ||
            typeof application !== 'object' ||
            Array.isArray(application) ||
            application.consent !== true ||
            application.website ||
            typeof turnstileToken !== 'string' ||
            !turnstileToken ||
            turnstileToken.length > 2048
        ) {
            return reply(400, { ok: false, code: 'INVALID_REQUEST' });
        }

        const requiredFields = [
            'fullName', 'email', 'country', 'experience',
            'primaryExpertise', 'position', 'availability',
            'currency', 'summary'
        ];

        if (application.primaryExpertise === 'Other / Not Listed') {
            requiredFields.push('customExpertise');
        }

        if (application.position === 'Other / Not Listed') {
            requiredFields.push('customPosition');
        }

        const validation = validateTextFields(
            application,
            CAREERS_LIMITS,
            requiredFields
        );

        if (
            !validation.valid ||
            !validateCareerSelections(application) ||
            !isValidEmail(application.email) ||
            !isValidPhone(application.phone ?? '') ||
            !isValidProfileUrl(application.linkedin ?? '') ||
            !isValidProfileUrl(application.portfolio ?? '')
        ) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        const numeric = value =>
            typeof value === 'number' ||
            (typeof value === 'string' && value.trim() !== '');

        const hours = Number(application.hours);
        const rate = Number(application.rate);

        if (
            !numeric(application.hours) ||
            !Number.isInteger(hours) ||
            hours < FORM_LIMITS.minWeeklyHours ||
            hours > FORM_LIMITS.maxWeeklyHours ||
            !numeric(application.rate) ||
            !Number.isFinite(rate) ||
            rate < 0
        ) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        const resume = application.resume;

        if (
            !resume ||
            typeof resume !== 'object' ||
            Array.isArray(resume) ||
            typeof resume.name !== 'string' ||
            resume.name.length > FORM_LIMITS.resumeFilename ||
            !/\.(pdf|doc|docx)$/i.test(resume.name) ||
            typeof resume.base64 !== 'string' ||
            !resume.base64.length ||
            resume.base64.length >
                Math.ceil(FORM_LIMITS.resumeBytes / 3) * 4 ||
            resume.base64.length % 4 !== 0 ||
            /[^A-Za-z0-9+/=]/.test(resume.base64) ||
            /=/.test(resume.base64.slice(0, -2))
        ) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        let decoded;

        try {
            decoded = atob(resume.base64);
        } catch {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        if (
            !decoded.length ||
            decoded.length > FORM_LIMITS.resumeBytes
        ) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        const extension = resume.name.split('.').pop().toLowerCase();

        const signatures = {
            pdf: [37, 80, 68, 70, 45],
            doc: [208, 207, 17, 224, 161, 177, 26, 225],
            docx: [80, 75, 3, 4]
        };

        if (!signatures[extension].every(
            (byte, index) => decoded.charCodeAt(index) === byte
        )) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        const form = new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: turnstileToken
        });

        const ip = request.headers.get('CF-Connecting-IP');

        if (ip) form.set('remoteip', ip);

        // Verify Cloudflare Turnstile token
        stage = 'TURNSTILE_VERIFICATION';

        const check = await fetch(
            'https://challenges.cloudflare.com/turnstile/v0/siteverify',
            {
                method: 'POST',
                body: form
            }
        );

        if (!check.ok)
            return reply(503, { ok: false, code: 'VERIFICATION_UNAVAILABLE' });

        const verdict = await check.json();

        if (
            !verdict.success ||
            (!isLocal && (
                verdict.hostname !== host ||
                verdict.action !== 'careers'
            ))
        ) {
            return reply(403, { ok: false, code: 'VERIFICATION_FAILED' });
        }

        console.log('[Careers] Turnstile verification successful');

        // Reject inappropriate content before forwarding to storage.
        // Full Name is excluded to avoid rejecting legitimate names.
        const fields = [
            'currentRole',
            'customExpertise',
            'customPosition',
            'otherSkills',
            'availability',
            'summary',
            'notes',
            'primaryExpertise',
            'position'
        ];

        if (
            fields.some(field => typeof application[field] !== 'string') ||
            typeof application.resume?.name !== 'string'
        ) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        if (
            !validateContentFields(application, fields).valid ||
            containsInappropriateContent(application.resume.name)
        ) {
            return reply(400, {
                ok: false,
                code: 'INAPPROPRIATE_CONTENT'
            });
        }

        // Validate Google Apps Script endpoint
        stage = 'VALIDATE_ENDPOINT';

        const url = new URL(env.RECRUITMENT_API_URL);

        if (
            url.origin !== 'https://script.google.com' ||
            !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)
        ) {
            return reply(503, { ok: false, code: 'UNAVAILABLE' });
        }

        const payload = JSON.stringify({
            apiSecret: env.RECRUITMENT_API_SECRET,
            submissionId,
            application
        });

        if (new TextEncoder().encode(payload).length > 7500000)
            return reply(413, { ok: false, code: 'TOO_LARGE' });

        // Forward application to Google Apps Script
        stage = 'APPS_SCRIPT_POST';

        console.log('[Careers] Sending application to backend');

        const upstream = await fetch(url.toString(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: payload,
            redirect: 'manual'
        });

        console.log('[Careers] Upstream status:', upstream.status);

        let response = upstream;

        // Handle Google Apps Script response redirect
        if ([301, 302, 303].includes(upstream.status)) {
            stage = 'VALIDATE_REDIRECT';

            const next = new URL(
                upstream.headers.get('Location') || '',
                url
            );

            console.log('[Careers] Redirect hostname:', next.hostname);

            if (next.origin !== 'https://script.googleusercontent.com')
                return reply(502, {
                    ok: false,
                    code: 'UPSTREAM_ERROR'
                });

            stage = 'FOLLOW_REDIRECT';

            response = await fetch(next.toString(), {
                method: 'GET',
                redirect: 'manual'
            });

            console.log(
                '[Careers] Redirect response status:',
                response.status
            );
        }

        console.log('[Careers] Final status:', response.status);

        console.log(
            '[Careers] Response content type:',
            response.headers.get('Content-Type')
        );

        if (!response.ok)
            return reply(502, {
                ok: false,
                code: 'UPSTREAM_ERROR'
            });

        // Parse backend response
        stage = 'PARSE_RESPONSE';

        const result = await response.json();

        console.log('[Careers] Backend result:', {
            ok: result?.ok === true,
            duplicate: result?.duplicate === true
        });

        // Validate successful application response
        stage = 'VALIDATE_RESPONSE';

        if (
            result.ok === true &&
            typeof result.id === 'string' &&
            result.id.startsWith('ABS-APP-')
        ) {
            return reply(200, {
                ok: true,
                id: result.id,
                duplicate: result.duplicate === true
            });
        }

        const codes = {
            INVALID_REQUEST: 400,
            INAPPROPRIATE_CONTENT: 400,
            BUSY: 503,
            REVIEW_REQUIRED: 409
        };

        if (Object.hasOwn(codes, result.code))
            return reply(codes[result.code], {
                ok: false,
                code: result.code
            });

        return reply(502, {
            ok: false,
            code: 'UPSTREAM_ERROR'
        });

    } catch (error) {
        // Log diagnostic information without exposing sensitive data
        console.error('[Careers] Request failed:', {
            stage,
            errorType: error?.name || 'UnknownError'
        });

        return reply(503, {
            ok: false,
            code: 'SUBMISSION_UNCERTAIN'
        });
    }
}
