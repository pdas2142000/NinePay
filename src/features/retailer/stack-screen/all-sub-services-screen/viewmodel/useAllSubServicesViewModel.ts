/**React Imports */
import { useCallback, useMemo } from 'react';

/**Library */
import { RouteProp, useRoute } from '@react-navigation/native';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Navigation */
import { navigate } from '@navigation/navigationService';
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';

/**Local Imports */
import { getSubServiceIcon } from '@features/retailer/tab-screen/home-screen/helper/subServiceIcons';

type AllSubServicesRoute = RouteProp<
    ContentStackParamList,
    'AllSubServicesScreen'
>;

interface BbpsCategorySection {
    title: string;
    subtitle: string;
    data: CategoryGridItem[];
}

const BBPS_CATEGORY_GROUPS = [
    {
        title: 'Telecom & Recharges',
        subtitle: 'Mobile, DTH and communication services',
        codes: [
            'MOBILE_PREPAID',
            'MOBILE_POSTPAID',
            'DTH',
            'CABLE_TV',
            'LANDLINE_POSTPAID',
            'BROADBAND_POSTPAID',
        ],
    },
    {
        title: 'Utilities',
        subtitle: 'Electricity, gas, water and municipal bills',
        codes: [
            'ELECTRICITY',
            'LPG',
            'WATER',
            'MUNICIPAL_SERVICES',
            'MUNICIPAL_TAXES',
        ],
    },
    {
        title: 'Vehicle Payments',
        subtitle: 'FASTag, transit and traffic payments',
        codes: ['FASTAG', 'NCMC_RECHARGE', 'E_CHALLAN'],
    },
    {
        title: 'Housing & Society',
        subtitle: 'Rent, housing society and association payments',
        codes: ['HOUSING_SOCIETY', 'RENTAL', 'CLUBS_AND_ASSOCIATIONS'],
    },
    {
        title: 'Financial Services',
        subtitle: 'Credit card, loan, insurance and savings',
        codes: [
            'CREDIT_CARD',
            'LOAN_REPAYMENT',
            'INSURANCE',
            'NPS',
            'RECURRING_DEPOSIT',
        ],
    },
    {
        title: 'Others',
        subtitle: 'Education, healthcare, donations and more',
        codes: [
            'BALANCE_ENQUIRE',
            'DONATION',
            'EDUCATION_FEES',
            'HOSPITAL',
            'HOSPITAL_AND_PATHOLOGY',
            'SUBSCRIPTION',
        ],
    },
] as const;

const normalizeServiceCode = (serviceCode: string) =>
    serviceCode.trim().toUpperCase().replace(/[\s_-]/g, '');

const useAllSubServicesViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { service } = useRoute<AllSubServicesRoute>().params;
    const serviceCode = normalizeServiceCode(service.serviceCode);
    const title =
        serviceCode === 'BBPS'
            ? 'Pay Your Bills'
            : service.displayName || service.serviceName;

    const items = useMemo<CategoryGridItem[]>(
        () =>
            service.subServices.map((subService) => ({
                id: subService.id,
                title: subService.displayName || subService.subServiceName,
                ...getSubServiceIcon(subService),
            })),
        [service.subServices],
    );

    const bbpsSections = useMemo<BbpsCategorySection[]>(() => {
        if (serviceCode !== 'BBPS') return [];

        const groupedItems = new Map<string, CategoryGridItem[]>(
            BBPS_CATEGORY_GROUPS.map((group) => [group.title, []]),
        );

        service.subServices.forEach((subService) => {
            const categoryCode = subService.subServiceCode
                .trim()
                .toUpperCase()
                .replace(/[\s-]+/g, '_');
            const category = BBPS_CATEGORY_GROUPS.find((group) =>
                (group.codes as readonly string[]).includes(categoryCode),
            );
            const sectionTitle = category?.title ?? 'Others';

            groupedItems.get(sectionTitle)?.push({
                id: subService.id,
                title: subService.displayName || subService.subServiceName,
                ...getSubServiceIcon(subService),
            });
        });

        return BBPS_CATEGORY_GROUPS.map((group) => ({
            title: group.title,
            subtitle: group.subtitle,
            data: groupedItems.get(group.title) ?? [],
        })).filter((section) => section.data.length > 0);
    }, [service.subServices, serviceCode]);

    const handleSubServicePress = useCallback(
        (item: CategoryGridItem) => {
            const subService = service.subServices.find(
                (entry) => entry.id === item.id,
            );

            if (!subService) return;

            const displayName =
                subService.displayName || subService.subServiceName;

            if (serviceCode === 'BBPS') {
                navigate('BbpsBillerScreen', {
                    subServiceId: subService.id,
                    displayName,
                });
                return;
            }

            navigate('SingleServiceScreen', {
                serviceId: service.id,
                displayName,
            });
        },
        [service, serviceCode],
    );

    return {
        scrollY,
        onScroll,
        scrollRef,
        title,
        serviceCode,
        items,
        bbpsSections,
        handleSubServicePress,
    };
};

export default useAllSubServicesViewModel;
