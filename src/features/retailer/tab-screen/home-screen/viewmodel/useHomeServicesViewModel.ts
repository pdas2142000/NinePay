/**React Imports */
import { useMemo } from 'react';

/**Types */
import type { ServiceWithSubServices } from '@features/retailer/shared/model/retailerShared.model';

const getServiceCode = (service: ServiceWithSubServices) =>
    service.serviceCode
        .trim()
        .toUpperCase()
        .replace(/[\s_-]/g, '');

const useHomeServicesViewModel = (services: ServiceWithSubServices[]) =>
    useMemo(() => {
        const aepsService = services.find((service) =>
            ['AEPSS', 'AEPS'].includes(getServiceCode(service)),
        );
        const bbpsService = services.find(
            (service) => getServiceCode(service) === 'BBPS',
        );

        return {
            aepsService,
            bbpsService,
            hasServices: Boolean(aepsService || bbpsService),
        };
    }, [services]);

export default useHomeServicesViewModel;
