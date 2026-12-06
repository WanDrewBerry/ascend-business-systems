import {
    contactServices,
    engagementTypes as contactEngagement
} from "../src/data/services.js";

import {
    careerExpertise,
    engagementTypes as careerEngagement,
    OTHER_POSITION
} from "../src/data/careerSkills.js";

import { getCountries } from "react-phone-number-input";
import countryLabels from "react-phone-number-input/locale/en.json";

const countries = getCountries().map(
    code => countryLabels[code] || code
);

const experienceOptions = [
    "Less than 1 year",
    "1\u20132 years",
    "3\u20135 years",
    "6\u201310 years",
    "More than 10 years"
];

const currencies = [
    "PHP", "USD", "EUR", "GBP",
    "AUD", "CAD", "SGD", "Other"
];

function validList(values, allowed, required = false) {
    return Array.isArray(values) &&
        (!required || values.length > 0) &&
        values.length <= allowed.length &&
        new Set(values).size === values.length &&
        values.every(value =>
            typeof value === "string" &&
            allowed.includes(value)
        );
}

export function validateContactSelections(inquiry) {
    if (!inquiry ||
        typeof inquiry !== "object" ||
        Array.isArray(inquiry) ||
        typeof inquiry.specificRequirements !== "string") {
        return false;
    }
    const service = contactServices.find(
        item => item.category === inquiry.serviceNeeded
    );

    if (!service) return false;

    if (inquiry.country !== "" &&
        !countries.includes(inquiry.country)) {
        return false;
    }

    const engagements = [
        ...contactEngagement.map(item => item.label),
        "Not specified"
    ];

    if (!engagements.includes(inquiry.engagementType)) {
        return false;
    }

    if (inquiry.specificRequirements === "Not specified") {
        return true;
    }

    const requirements = service.id === "multiple-services"
        ? contactServices.filter(item =>
            !["multiple-services", "other", "not-sure-yet"]
                .includes(item.id)
        ).map(item => item.category)
        : (service.offerings || []);

    return validList(
        inquiry.specificRequirements.split(", "),
        [...requirements, "Other / Not Sure Yet"],
        true
    );
}

export function validateCareerSelections(application) {
    if (!countries.includes(application.country) ||
        !experienceOptions.includes(application.experience) ||
        !currencies.includes(application.currency)) {
        return false;
    }

    const primary = careerExpertise.find(
        item => item.category === application.primaryExpertise
    );

    const customPrimary =
        application.primaryExpertise === "Other / Not Listed";

    if (!primary && !customPrimary) return false;

    const positions = [
        ...(primary?.positions || []),
        OTHER_POSITION
    ];

    if (!positions.includes(application.position)) {
        return false;
    }

    if (!customPrimary && application.customExpertise) {
        return false;
    }

    if (application.position !== OTHER_POSITION &&
        application.customPosition) {
        return false;
    }

    const additionalOptions = careerExpertise
        .filter(item => item.category !== application.primaryExpertise)
        .map(item => item.category);

    if (!validList(application.additional, additionalOptions)) {
        return false;
    }

    const selectedAreas = careerExpertise.filter(item =>
        item.category === application.primaryExpertise ||
        application.additional.includes(item.category)
    );

    const allowedSkills = [
        ...new Set(selectedAreas.flatMap(item => item.skills))
    ];

    return validList(application.skills, allowedSkills) &&
        validList(
            application.engagement,
            careerEngagement.map(item => item.label),
            true
        );
}
