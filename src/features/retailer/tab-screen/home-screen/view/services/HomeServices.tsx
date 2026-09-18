/**React Imports */
import React from 'react';

/**Local Imports */
import ServiceSection from './ServiceSection';
import BbpsServiceBanner from '../bbps-service-banner/BbpsServiceBanner';
import { ServiceSectionStyles as styles } from './styles';
import type { ServiceDisplay } from '@features/retailer/shared/model/retailerShared.model';
import useHomeServicesViewModel from '../../viewmodel/useHomeServicesViewModel';

/**Components */
import NotFound from '@comp/not-found';
import { isUat } from '@core/theme';

interface HomeServicesProps {
    services: ServiceDisplay[];
    isError: boolean;
    children?: React.ReactNode;
}

const HomeServices: React.FC<HomeServicesProps> = ({
    services,
    isError,
    children,
}) => {
    const { bbpsService, hasServices, RechargeService, PSService } =
        useHomeServicesViewModel(services, isError);

    if (!hasServices) {
        return (
            <>
                <NotFound
                    title="No services available"
                    containerStyle={styles.np_state}
                />
                {children}
            </>
        );
    }

    return (
        <>
            {/* Recharge Service */}
            {RechargeService ? (
                <ServiceSection service={RechargeService} />
            ) : null}

            {/* Ninepay Payment Service */}
            {PSService ? <ServiceSection service={PSService} /> : null}

            {/* Bharat Connect Payment Service */}
            {isUat && bbpsService ? (
                <ServiceSection service={bbpsService} />
            ) : null}

            {/* Bharat Connect banner */} 
            {isUat && bbpsService ? (
                <BbpsServiceBanner service={bbpsService} />
            ) : null}

            {children}
        </>
    );
};

export default HomeServices;
