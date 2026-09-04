/**React Imports */
import { useCallback, useMemo } from 'react';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';
import type { ServiceWithSubServices } from '@features/retailer/shared/model/retailerShared.model';

/**Navigation */
import { navigate } from '@navigation/navigationService';

/**Local Imports */
import { getSubServiceIcon } from '../helper/subServiceIcons';
import { useToast } from '@store/toast/toast.selector';

const HOME_SUB_SERVICE_LIMIT = 8;

const getServiceCode = (service: ServiceWithSubServices) =>
    service.serviceCode
        .trim()
        .toUpperCase()
        .replace(/[\s_-]/g, '');

const useServiceSectionViewModel = (
    service: ServiceWithSubServices,
    subServiceLimit = HOME_SUB_SERVICE_LIMIT,
) => {
    const serviceCode = getServiceCode(service);
    const { showToast } = useToast();
    const title =
        serviceCode === 'BBPS'
            ? 'Pay Your Bills'
            : service.displayName || service.serviceName;
    const items = useMemo<CategoryGridItem[]>(
        () =>
            service.subServices.slice(0, subServiceLimit).map((subService) => ({
                id: subService.id,
                title: subService.displayName || subService.subServiceName,
                ...getSubServiceIcon(subService),
            })),
        [service.subServices, subServiceLimit],
    );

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

    //         if (['AEPSS', 'AEPS'].includes(serviceCode)) {
    //             navigate('SingleServiceScreen', {
    //                 serviceId: service.id,
    //                 displayName,
    //             });
    //         }
    //     },
    //     [service, serviceCode],
    // );
    const handleSubServicePress = () => {
        showToast('info', 'Work in progress');
    };

    const handleViewAll = useCallback(() => {
        navigate('AllSubServicesScreen', { service });
    }, [service]);

    return {
        title,
        serviceCode,
        items,
        showViewAll: service.subServices.length > subServiceLimit,
        handleSubServicePress,
        handleViewAll,
        showToast,
    };
};

export default useServiceSectionViewModel;
