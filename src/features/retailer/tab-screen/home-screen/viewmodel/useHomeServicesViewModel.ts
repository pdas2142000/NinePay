/**React Imports */
import { useMemo } from 'react';

/**Types */
import type { ServiceWithSubServices } from '@features/retailer/shared/model/retailerShared.model';

const useHomeServicesViewModel = (services: ServiceWithSubServices[]) =>
    useMemo(() => {
        const aepsService = services.find((service) =>
            ['AEPSS', 'AEPS'].includes(service.serviceCode),
        );
        const bbpsService = services.find(
            (service) => service.serviceCode === 'BBPS',
        );
        const RechargeService = services.find(
            (service) => service.serviceCode === 'RC_RECHARGE',
        );

        return {
            aepsService,
            bbpsService,
            RechargeService,
            hasServices: Boolean(aepsService || bbpsService || RechargeService),
        };
    }, [services]);

export default useHomeServicesViewModel;
