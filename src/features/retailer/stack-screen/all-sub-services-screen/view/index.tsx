/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Imports */
import useAllSubServicesViewModel from '../viewmodel/useAllSubServicesViewModel';

/**Components */
import { ContentLayout } from '@layout';
import CategoryGrid from '@comp/category-grid';
import NotFound from '@comp/not-found';

/**Images */
import BharatConnectIcon from '@images/bharat-connect/bc_promary.svg';

/**Styles */
import { AllSubServicesScreenStyles as styles } from './styles';

const AllSubServicesScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        title,
        serviceCode,
        items,
        handleSubServicePress,
    } = useAllSubServicesViewModel();

    return (
        <ContentLayout
            screenName={title}
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            headerChildren={
                serviceCode === 'BBPS' ? (
                    <View style={styles.np_header_image}>
                        <BharatConnectIcon width="100%" height="100%" />
                    </View>
                ) : undefined
            }
        >
            {items.length ? (
                <CategoryGrid
                    data={items}
                    onItemPress={handleSubServicePress}
                />
            ) : (
                <NotFound
                    title={`No ${title} services available`}
                    containerStyle={styles.np_empty_state}
                    isHideAnim
                />
            )}
        </ContentLayout>
    );
};

export default AllSubServicesScreen;
