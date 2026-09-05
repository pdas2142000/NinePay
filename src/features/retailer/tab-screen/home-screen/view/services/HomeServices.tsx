/**React Imports */
import React from 'react';

/**Local Imports */
import ServiceSection from './ServiceSection';
import { ServiceSectionStyles as styles } from './styles';
import type { ServiceWithSubServices } from '@features/retailer/shared/model/retailerShared.model';
import useHomeServicesViewModel from '../../viewmodel/useHomeServicesViewModel';

/**Components */
import InternalError from '@comp/internal-error';
import NotFound from '@comp/not-found';

interface HomeServicesProps {
    services: ServiceWithSubServices[];
    isError: boolean;
    children: React.ReactNode;
}

const HomeServices: React.FC<HomeServicesProps> = ({
    services,
    isError,
    children,
}) => {
    const { bbpsService, hasServices, RechargeService } =
        useHomeServicesViewModel(services);

    if (isError) {
        return (
            <>
                <InternalError containerStyle={styles.np_state} />
                {children}
            </>
        );
    }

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

    console.log('RechargeService', RechargeService);

    return (
        <>
            {/* {aepsService ? <ServiceSection service={aepsService} /> : null} */}
            {bbpsService ? <ServiceSection service={bbpsService} /> : null}
            {RechargeService ? (
                <ServiceSection service={RechargeService} />
            ) : null}
            {children}
        </>
    );
};

export default HomeServices;
