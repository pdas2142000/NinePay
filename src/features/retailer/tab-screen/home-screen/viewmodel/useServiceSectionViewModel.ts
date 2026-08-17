/**React Imports */
import { useCallback, useMemo } from 'react';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';
import type { ServiceWithSubServices } from '@features/retailer/shared/model/retailerShared.model';

/**Navigation */
import { navigate } from '@navigation/navigationService';

/**Local Imports */
import { getSubServiceIcon } from '../helper/subServiceIcons';

const HOME_SUB_SERVICE_LIMIT = 4;

const getServiceCode = (service: ServiceWithSubServices) =>
    service.serviceCode
        .trim()
        .toUpperCase()
        .replace(/[\s_-]/g, '');

const useServiceSectionViewModel = (service: ServiceWithSubServices) => {
    const title = service.displayName || service.serviceName;
    const items = useMemo<CategoryGridItem[]>(
        () =>
            service.subServices
                .slice(0, HOME_SUB_SERVICE_LIMIT)
                .map((subService) => ({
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

            const serviceCode = getServiceCode(service);
            const displayName =
                subService.displayName || subService.subServiceName;

            if (serviceCode === 'BBPS') {
                navigate('BbpsBillerScreen', {
                    subServiceId: subService.id,
                    displayName,
                });
                return;
            }

            if (['AEPSS', 'AEPS'].includes(serviceCode)) {
                navigate('SingleServiceScreen', {
                    serviceId: service.id,
                    displayName,
                });
            }
        },
        [service],
    );

    const handleViewAll = useCallback(() => {
        navigate('ServicesScreen');
    }, []);

    return {
        title,
        items,
        showViewAll: service.subServices.length > HOME_SUB_SERVICE_LIMIT,
        handleSubServicePress,
        handleViewAll,
    };
};

export default useServiceSectionViewModel;
