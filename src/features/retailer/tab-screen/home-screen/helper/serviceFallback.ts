import type {
    CatalogId,
    ServiceDisplay,
} from '@features/retailer/shared/model/retailerShared.model';

const FALLBACK_PREFIX = 'fallback:';

export const isFallbackServiceId = (id: CatalogId) =>
    typeof id === 'string' && id.startsWith(FALLBACK_PREFIX);

const createService = (
    serviceCode: string,
    displayName: string,
    entries: [string, string][],
): ServiceDisplay => ({
    id: `${FALLBACK_PREFIX}${serviceCode}`,
    serviceCode,
    serviceName: displayName,
    displayName,
    subServices: entries.map(([subServiceCode, name]) => ({
        id: `${FALLBACK_PREFIX}${serviceCode}:${subServiceCode}`,
        subServiceCode,
        subServiceName: name,
        displayName: name,
    })),
});

/** Local display data only; these IDs must never be sent to the API. */
export const fallbackServices: ServiceDisplay[] = [
    createService('BBPS', 'Pay Your Bills', [
        ['ELECTRICITY', 'Electricity'],
        ['LPG', 'LPG Gas'],
        ['MOBILE_POSTPAID', 'Mobile Postpaid'],
        ['FASTAG', 'FASTag'],
        ['BROADBAND_POSTPAID', 'Broadband'],
        ['CREDIT_CARD', 'Credit Card'],
        ['WATER', 'Water'],
        ['CABLE_TV', 'Cable TV'],
        ['INSURANCE', 'Insurance'],
        ['LOAN_REPAYMENT', 'Loan Repayment'],
        ['NCMC_RECHARGE', 'NCMC Recharge'],
        ['CLUBS_AND_ASSOCIATIONS', 'Clubs & Associations'],
        ['E_CHALLAN', 'E-Challan'],
        ['DONATION', 'Donation'],
        ['EDUCATION_FEES', 'Education Fees'],
        ['HOSPITAL', 'Hospital'],
        ['HOSPITAL_AND_PATHOLOGY', 'Hospital & Pathology'],
        ['HOUSING_SOCIETY', 'Housing Society'],
        ['LANDLINE_POSTPAID', 'Landline Postpaid'],
        ['MUNICIPAL_SERVICES', 'Municipal Services'],
        ['MUNICIPAL_TAXES', 'Municipal Taxes'],
        ['NPS', 'NPS'],
        ['RECURRING_DEPOSIT', 'Recurring Deposit'],
        ['RENTAL', 'Rent'],
        ['SUBSCRIPTION', 'Subscription'],
    ]),
    createService('RC_RECHARGE', 'Recharge', [
        ['A', 'Airtel'],
        ['JIO', 'Jio'],
        ['VI', 'Vi'],
        ['BSNL', 'BSNL'],
        ['BSNLT', 'BSNL Top Up'],
        ['DTV', 'Dish TV'],
        ['ADT', 'Airtel Digital TV'],
        ['VDTV', 'Videocon D2H'],
        ['SUND', 'Sun Direct'],
        ['TSKY', 'Tata Play'],
    ]),
];

export const resolveHomeServices = (
    services: ServiceDisplay[] | null | undefined,
    isError = false,
): ServiceDisplay[] => {
    if (isError || !services?.length) return fallbackServices;

    const resolved = fallbackServices.map((fallback) => {
        const service = services.find(
            (entry) => entry.serviceCode === fallback.serviceCode,
        );
        if (!service) return fallback;
        if (!service.subServices?.length) {
            return { ...service, subServices: fallback.subServices };
        }
        return service;
    });

    return [
        ...resolved,
        ...services.filter(
            (service) =>
                !fallbackServices.some(
                    (fallback) => fallback.serviceCode === service.serviceCode,
                ),
        ),
    ];
};

/** Preserve every API service and its order on the All Services screen. */
export const resolveAllServices = (
    services: ServiceDisplay[] | null | undefined,
    isError = false,
): ServiceDisplay[] => {
    if (isError || !services?.length) return fallbackServices;

    const resolved = services.map((service) => {
        const fallback = fallbackServices.find(
            (entry) => entry.serviceCode === service.serviceCode,
        );
        return fallback && !service.subServices?.length
            ? { ...service, subServices: fallback.subServices }
            : service;
    });

    return [
        ...resolved,
        ...fallbackServices.filter(
            (fallback) =>
                !services.some(
                    (service) => service.serviceCode === fallback.serviceCode,
                ),
        ),
    ];
};
