/**React Imports */
import { useMemo } from 'react';

/**Library */
import { RouteProp, useRoute } from '@react-navigation/native';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Navigation */
import type { ContentStackParamList } from '@navigation/navigationTypes';
// import { navigate } from '@navigation/navigationService';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';

/**Local Imports */
import { getSubServiceIcon } from '@features/retailer/tab-screen/home-screen/helper/subServiceIcons';
// import { isFallbackServiceId } from '@features/retailer/tab-screen/home-screen/helper/serviceFallback';
import { useToast } from '@store/toast/toast.selector';
// import { useWalletAccessStore } from '@store/wallet/walletAccess.store';
import { isDthRecharge } from '../../helper/rechargeType';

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
        subtitle: 'Credit card, loan and savings',
        codes: ['CREDIT_CARD', 'LOAN_REPAYMENT', 'NPS', 'RECURRING_DEPOSIT'],
    },
    {
        title: 'Insurance Services',
        subtitle: 'Life, health, general and others insurance ',
        codes: ['INSURANCE'],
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

const useAllSubServicesViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { service } = useRoute<AllSubServicesRoute>().params;
    const serviceCode = service.serviceCode;
    const { showToast } = useToast();
    // const checkWalletAccess = useWalletAccessStore(
    //     (state) => state.checkWalletAccess,
    // );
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

    const rechargeSections = useMemo(() => {
        if (serviceCode !== 'RC_RECHARGE') return [];

        const mobileItems: CategoryGridItem[] = [];
        const tvItems: CategoryGridItem[] = [];

        service.subServices.forEach((subService, index) => {
            const group = isDthRecharge(subService.subServiceCode)
                ? tvItems
                : mobileItems;
            group.push(items[index]);
        });

        return [
            {
                title: 'Mobile Recharge',
                subtitle: 'Recharge your mobile plans and top up your balance',
                data: mobileItems,
            },
            {
                title: 'TV Recharge',
                subtitle: 'Recharge your DTH connection',
                data: tvItems,
            },
        ].filter((section) => section.data.length > 0);
    }, [service.subServices, serviceCode, items]);

    // const handleSubServicePress = useCallback(
    //     (item: CategoryGridItem) => {
    //         const subService = service.subServices.find(
    //             (entry) => entry.id === item.id,
    //         );

    //         if (!subService) return;

    //         const displayName =
    //             subService.displayName || subService.subServiceName;

    //         if (serviceCode === 'BBPS') {
    //             navigate('BbpsBillerScreen', {
    //                 subServiceId: subService.id,
    //                 displayName,
    //             });
    //             return;
    //         }

    //     },
    //     [service, serviceCode],
    // );

    // const handleSubServicePress = (item: CategoryGridItem) => {
    //     // if (!checkWalletAccess()) return;
    //     // if (isFallbackServiceId(item.id)) {
    //     //     showToast(
    //     //         'info',
    //     //         'This service is temporarily unavailable. Please try again later.',
    //     //     );
    //     //     return;
    //     // }
    //     // if (serviceCode === 'RC_RECHARGE') {
    //     //     const subService = service.subServices.find(
    //     //         (entry) => entry.id === item.id,
    //     //     );
    //     //     if (!subService) return;
    //     //     navigate('RechargeFinalFormScreen', {
    //     //         serviceId: service.id,
    //     //         subServiceId: subService.id,
    //     //         subServiceCode: subService.subServiceCode,
    //     //         displayName:
    //     //             subService.displayName || subService.subServiceName,
    //     //     });
    //     //     return;
    //     // }
    //     showToast('info', 'work in progress');
    // };

    const handleSubServicePress = () => {
        showToast('info', 'Work in progress');
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        title,
        serviceCode,
        items,
        bbpsSections,
        rechargeSections,
        handleSubServicePress,
    };
};

export default useAllSubServicesViewModel;
