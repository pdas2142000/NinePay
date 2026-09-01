/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { ServicesScreenStyles as styles } from './styles';
import useServicesViewModel from '../viewmodel/useServicesViewModel';

/**Components */
import { ContentLayout } from '@layout';
import ServiceSection from '@features/retailer/tab-screen/home-screen/view/services/ServiceSection';
import DataStateWrapper from '@comp/view-state';
import InternalError from '@comp/internal-error';
import NotFound from '@comp/not-found';
import Spinner from '@comp/spinner';

/**Main Export */
const ServicesScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        services,
        isLoading,
        isError,
        refreshing,
        onRefresh,
    } = useServicesViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'All Services',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                refreshing,
                onRefresh,
                enableRefresh: true,
                isScrollWhenLoading: isLoading,
                contentStyle: styles.np_container,
            }}
        >
            <DataStateWrapper
                isLoading={isLoading}
                isError={isError}
                isEmpty={!services.length}
                loadingComponent={
                    <View style={styles.np_state}>
                        <Spinner />
                    </View>
                }
                errorComponent={
                    <InternalError containerStyle={styles.np_state} />
                }
                emptyComponent={
                    <NotFound
                        title="No services available"
                        containerStyle={styles.np_state}
                    />
                }
            >
                {services.map((service) => (
                    <ServiceSection
                        key={service.id}
                        service={service}
                        subServiceLimit={8}
                    />
                ))}
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default ServicesScreen;
