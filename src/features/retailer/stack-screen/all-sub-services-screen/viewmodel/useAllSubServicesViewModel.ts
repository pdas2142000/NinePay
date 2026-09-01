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
        handleSubServicePress,
    };
};

export default useAllSubServicesViewModel;
