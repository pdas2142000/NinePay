/**React Imports */
import { useMemo } from 'react';

/**Types */
import type { ServiceDisplay } from '@features/retailer/shared/model/retailerShared.model';
import { resolveHomeServices } from '../helper/serviceFallback';

const useHomeServicesViewModel = (catalog: ServiceDisplay[], isError = false) =>
    useMemo(() => {
        const services = resolveHomeServices(catalog, isError);
        console.log('services', services);
        const aepsService = services.find((service) =>
            ['AEPSS', 'AEPS'].includes(service.serviceCode),
        );
        const bbpsService = services.find(
            (service) => service.serviceCode === 'BBPS',
        );
        const RechargeService = services.find(
            (service) => service.serviceCode === 'RC_RECHARGE',
        );
        const PSService = services.find(
            (service) => service.serviceCode === 'PS',
        );

        return {
            aepsService,
            bbpsService,
            RechargeService,
            hasServices: Boolean(
                aepsService || bbpsService || RechargeService || PSService,
            ),
            PSService,
        };
    }, [catalog, isError]);

export default useHomeServicesViewModel;
