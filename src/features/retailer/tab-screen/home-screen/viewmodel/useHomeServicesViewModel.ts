/**React Imports */
import { useMemo } from 'react';

/**Types */
import type { ServiceDisplay } from '@features/retailer/shared/model/retailerShared.model';
import { resolveHomeServices } from '../helper/serviceFallback';

const useHomeServicesViewModel = (catalog: ServiceDisplay[], isError = false) =>
    useMemo(() => {
        const services = resolveHomeServices(catalog, isError);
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
    }, [catalog, isError]);

export default useHomeServicesViewModel;
