/**React Imports */
import { useCallback, useMemo } from 'react';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';
import type { ServiceDisplay } from '@features/retailer/shared/model/retailerShared.model';

/**Navigation */
import { navigate } from '@navigation/navigationService';

/**Local Imports */
import { getSubServiceIcon } from '../helper/subServiceIcons';
// import { isFallbackServiceId } from '../helper/serviceFallback';
// import { useWalletAccessStore } from '@store/wallet/walletAccess.store';
import { useToast } from '@store/toast/toast.selector';

const HOME_SUB_SERVICE_LIMIT = 8;

/** BBPS services that should appear first on the home screen. */
const BBPS_HOME_SUB_SERVICE_PRIORITY = [
    'ELECTRICITY',
    'LPG',
    'MOBILE_POSTPAID',
    'FASTAG',
    'BROADBAND_POSTPAID',
    'CREDIT_CARD',
    'WATER',
    'CABLE_TV',
] as const;

/** Keep API codes consistent even if they contain spaces or hyphens. */
const normalizeSubServiceCode = (subServiceCode: string) =>
    subServiceCode
        .trim()
        .toUpperCase()
        .replace(/[\s-]+/g, '_');

const useServiceSectionViewModel = (
    service: ServiceDisplay,
    subServiceLimit = HOME_SUB_SERVICE_LIMIT,
) => {
    const serviceCode = service.serviceCode;
    const { showToast } = useToast();
    // const checkWalletAccess = useWalletAccessStore(
    //     (state) => state.checkWalletAccess,
    // );
    const title =
        serviceCode === 'BBPS'
            ? 'Pay Your Bills'
            : service.displayName || service.serviceName;
    const items = useMemo<CategoryGridItem[]>(() => {
        /**
         * The API controls the default order for every service.
         * Only BBPS gets the home-specific priority order defined above.
         */
        const orderedSubServices =
            serviceCode === 'BBPS'
                ? [...service.subServices].sort((first, second) => {
                      const firstPriority =
                          BBPS_HOME_SUB_SERVICE_PRIORITY.indexOf(
                              normalizeSubServiceCode(
                                  first.subServiceCode,
                              ) as (typeof BBPS_HOME_SUB_SERVICE_PRIORITY)[number],
                          );
                      const secondPriority =
                          BBPS_HOME_SUB_SERVICE_PRIORITY.indexOf(
                              normalizeSubServiceCode(
                                  second.subServiceCode,
                              ) as (typeof BBPS_HOME_SUB_SERVICE_PRIORITY)[number],
                          );

                      /**
                       * A code missing from the priority list is moved
                       * after preferred services, so it can still fill an
                       * empty home slot when a preferred service is absent.
                       */
                      return (
                          (firstPriority === -1
                              ? Number.MAX_SAFE_INTEGER
                              : firstPriority) -
                          (secondPriority === -1
                              ? Number.MAX_SAFE_INTEGER
                              : secondPriority)
                      );
                  })
                : service.subServices;

        /** Show only the configured number of services on the home grid. */
        return orderedSubServices
            .slice(0, subServiceLimit)
            .map((subService) => ({
                id: subService.id,
                title: subService.displayName || subService.subServiceName,
                ...getSubServiceIcon(subService),
            }));
    }, [service.subServices, serviceCode, subServiceLimit]);

    // const handleSubServicePress = useCallback(
    //     (item: CategoryGridItem) => {
    //         if (!checkWalletAccess()) return;
    //         const subService = service.subServices.find(
    //             (entry) => entry.id === item.id,
    //         );

    //         if (!subService) return;

    //         if (isFallbackServiceId(subService.id)) {
    //             showToast(
    //                 'info',
    //                 'This service is temporarily unavailable. Please try again later.',
    //             );
    //             return;
    //         }

    //         const displayName =
    //             subService.displayName || subService.subServiceName;

    //         if (serviceCode === 'BBPS') {
    //             navigate('BbpsBillerScreen', {
    //                 subServiceId: subService.id,
    //                 displayName,
    //             });
    //             return;
    //         }
    //         if (serviceCode === 'RC_RECHARGE') {
    //             navigate('RechargeFinalFormScreen', {
    //                 serviceId: service.id,
    //                 subServiceId: subService.id,
    //                 subServiceCode: subService.subServiceCode,
    //                 displayName,
    //             });
    //             return;
    //         }

    //         if (serviceCode === 'PS') {
    //             navigate('NinepayPaymentServiceScreen', {
    //                 displayName,
    //                 subServiceCode: subService.subServiceCode,
    //             });
    //             return;
    //         }
    //     },
    //     [service, serviceCode, showToast, checkWalletAccess],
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
