import { validateContactSelections } from "../../shared/formSelections.js";

// Cloudflare Pages Function: /api/contact
import { validateContentFields } from "../../shared/contentModeration.js";
import {
    CONTACT_LIMITS,
    validateTextFields,
    isValidEmail,
    isValidPhone
} from "../../shared/formValidation.js";

const MAX = 65536;
const HOSTS = new Set(['ascendbusinesssystems.com','www.ascendbusinesssystems.com']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function reply(status,body) {
    return new Response(JSON.stringify(body),{
        status,
        headers:{
            'Content-Type':'application/json; charset=utf-8',
            'Cache-Control':'no-store',
            'X-Content-Type-Options':'nosniff'
        }
    });
}

export async function onRequest({request,env}) {
    if (request.method !== 'POST')
        return reply(405,{ok:false,code:'METHOD_NOT_ALLOWED'});

    const url = new URL(request.url);

    const isLocal =
        env.LOCAL_TEST_MODE === 'true' &&
        ['localhost','127.0.0.1'].includes(url.hostname) &&
        [
            '1x0000000000000000000000000000000AA',
            '2x0000000000000000000000000000000AA'
        ].includes(env.CONTACT_TURNSTILE_SECRET_KEY);

    if (
        (!HOSTS.has(url.hostname) && !isLocal) ||
        request.headers.get('Origin') !== url.origin
    ) {
        return reply(403,{ok:false,code:'FORBIDDEN'});
    }

    if (
        !env.CONTACT_TURNSTILE_SECRET_KEY ||
        !env.CONTACT_API_SECRET ||
        !env.CONTACT_API_URL
    ) {
        return reply(503,{ok:false,code:'UNAVAILABLE'});
    }

    if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || ''))
        return reply(415,{ok:false,code:'INVALID_REQUEST'});

    if (Number(request.headers.get('Content-Length')) > MAX)
        return reply(413,{ok:false,code:'TOO_LARGE'});

    let stage = 'READ_REQUEST';

    try {
        if (!request.body)
            return reply(400,{ok:false,code:'INVALID_REQUEST'});

        const reader = request.body.getReader();
        const decoder = new TextDecoder('utf-8',{fatal:true});

        let raw = '', size = 0;

        try {
            while (true) {
                const {done,value} = await reader.read();

                if (done) break;

                size += value.byteLength;

                if (size > MAX) {
                    await reader.cancel();

                    return reply(413,{
                        ok:false,
                        code:'TOO_LARGE'
                    });
                }

                raw += decoder.decode(value,{stream:true});
            }

            raw += decoder.decode();

        } catch {
            return reply(400,{
                ok:false,
                code:'INVALID_REQUEST'
            });
        }

        let body;

        try {
            body = JSON.parse(raw);
        } catch {
            return reply(400,{
                ok:false,
                code:'INVALID_REQUEST'
            });
        }

        const {submissionId,inquiry,turnstileToken} = body || {};

        if (
            typeof submissionId !== 'string' ||
            !UUID.test(submissionId) ||
            !inquiry ||
            typeof inquiry !== 'object' ||
            Array.isArray(inquiry) ||
            inquiry.website !== '' ||
            typeof turnstileToken !== 'string' ||
            !turnstileToken ||
            turnstileToken.length > 2048
        ) {
            return reply(400,{
                ok:false,
                code:'INVALID_REQUEST'
            });
        }

        const validation = validateTextFields(
            inquiry,
            CONTACT_LIMITS,
            ['fullName', 'email', 'serviceNeeded', 'projectDetails']
        );

        if (
            !validation.valid ||
            !validateContactSelections(inquiry) ||
            Object.keys(CONTACT_LIMITS).some(
                field => typeof inquiry[field] !== 'string'
            ) ||
            !isValidEmail(inquiry.email) ||
            !isValidPhone(inquiry.contactNumber)
        ) {
            return reply(400, {
                ok: false,
                code: 'INVALID_REQUEST'
            });
        }

        stage = 'TURNSTILE_VERIFICATION';

        const form = new URLSearchParams({
            secret:env.CONTACT_TURNSTILE_SECRET_KEY,
            response:turnstileToken
        });

        const ip = request.headers.get('CF-Connecting-IP');

        if (ip) form.set('remoteip',ip);

        const check = await fetch(
            'https://challenges.cloudflare.com/turnstile/v0/siteverify',
            {
                method:'POST',
                body:form
            }
        );

        if (!check.ok)
            return reply(503,{
                ok:false,
                code:'VERIFICATION_UNAVAILABLE'
            });

        const verdict = await check.json();

        if (
            !verdict.success ||
            (!isLocal && (
                verdict.hostname !== url.hostname ||
                verdict.action !== 'contact'
            ))
        ) {
            return reply(403,{
                ok:false,
                code:'VERIFICATION_FAILED'
            });
        }

        console.log('[Contact] Turnstile verification successful');

        // Reject inappropriate content before forwarding to storage.
        // Full Name is excluded to avoid rejecting legitimate names.
        const fields = [
            'projectDetails',
            'specificRequirements',
            'serviceNeeded',
            'engagementType',
            'inquirySource'
        ];

        if (fields.some(field => typeof inquiry[field] !== 'string')) {
            return reply(400,{
                ok:false,
                code:'INVALID_REQUEST'
            });
        }

        if (!validateContentFields(inquiry,fields).valid) {
            return reply(400,{
                ok:false,
                code:'INAPPROPRIATE_CONTENT'
            });
        }

        stage = 'VALIDATE_ENDPOINT';

        const endpoint = new URL(env.CONTACT_API_URL);

        if (
            endpoint.origin !== 'https://script.google.com' ||
            !/^\/macros\/s\/[^/]+\/exec$/.test(endpoint.pathname)
        ) {
            return reply(503,{
                ok:false,
                code:'UNAVAILABLE'
            });
        }

        const payload = JSON.stringify({
            apiSecret:env.CONTACT_API_SECRET,
            submissionId,
            inquiry
        });

        if (new TextEncoder().encode(payload).length > MAX)
            return reply(413,{
                ok:false,
                code:'TOO_LARGE'
            });

        stage = 'APPS_SCRIPT_POST';

        let response = await fetch(endpoint.toString(),{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:payload,
            redirect:'manual'
        });

        console.log('[Contact] Upstream status:', response.status);

        if ([301,302,303].includes(response.status)) {
            stage = 'VALIDATE_REDIRECT';

            const next = new URL(
                response.headers.get('Location') || '',
                endpoint
            );

            console.log('[Contact] Redirect hostname:', next.hostname);

            if (next.origin !== 'https://script.googleusercontent.com')
                return reply(502,{
                    ok:false,
                    code:'UPSTREAM_ERROR'
                });

            stage = 'FOLLOW_REDIRECT';

            response = await fetch(next.toString(),{
                method:'GET',
                redirect:'manual'
            });
        }

        console.log(
            '[Contact] Final status:',
            response.status,
            'Content type:',
            response.headers.get('Content-Type')
        );

        if (!response.ok)
            return reply(502,{
                ok:false,
                code:'UPSTREAM_ERROR'
            });

        stage = 'PARSE_RESPONSE';

        const result = await response.json();

        const knownCodes = [
            'UNAUTHORIZED',
            'SERVER_ERROR',
            'INVALID_REQUEST',
            'BUSY',
            'REVIEW_REQUIRED',
            'INAPPROPRIATE_CONTENT'
        ];

        console.log('[Contact] Backend result:', {
            ok:result?.ok === true,
            duplicate:result?.duplicate === true,
            code:knownCodes.includes(result?.code)
                ? result.code
                : 'NONE_OR_UNKNOWN'
        });

        if (!result || typeof result !== 'object')
            return reply(502,{
                ok:false,
                code:'UPSTREAM_ERROR'
            });

        if (
            result.code === 'UNAUTHORIZED' ||
            result.code === 'SERVER_ERROR'
        ) {
            return reply(502,{
                ok:false,
                code:'UPSTREAM_ERROR'
            });
        }

        if (
            result.ok === true &&
            typeof result.id === 'string' &&
            result.id.startsWith('ABS-INQ-')
        ) {
            return reply(200,{
                ok:true,
                id:result.id,
                duplicate:result.duplicate === true
            });
        }

        const codes = {
            INVALID_REQUEST:400,
            INAPPROPRIATE_CONTENT:400,
            BUSY:503,
            REVIEW_REQUIRED:409
        };

        if (Object.hasOwn(codes,result.code))
            return reply(codes[result.code],{
                ok:false,
                code:result.code
            });

        return reply(502,{
            ok:false,
            code:'UPSTREAM_ERROR'
        });

    } catch(error) {
        console.error('[Contact] Request failed:',{
            stage,
            errorType:error?.name || 'UnknownError'
        });

        return reply(503,{
            ok:false,
            code:'SUBMISSION_UNCERTAIN'
        });
    }
}
