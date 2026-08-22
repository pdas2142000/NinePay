/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Imports */
import { ServiceSectionStyles as styles } from './styles';
import type { ServiceWithSubServices } from '@features/retailer/shared/model/retailerShared.model';
import useServiceSectionViewModel from '../../viewmodel/useServiceSectionViewModel';

/**Components */
import CategoryGrid from '@comp/category-grid';
import NotFound from '@comp/not-found';
import SectionHeader from '@comp/section-header';

export interface ServiceSectionProps {
    service: ServiceWithSubServices;
}

const ServiceSection: React.FC<ServiceSectionProps> = ({ service }) => {
    const {
        title,
        serviceCode,
        items,
        showViewAll,
        handleSubServicePress,
        handleViewAll,
    } = useServiceSectionViewModel(service);

    return (
        <View style={styles.np_section}>
            <SectionHeader
                title={title}
                leadingImage={
                    serviceCode === 'BBPS'
                        ? require('@images/bharat-connect/BC_small.png')
                        : undefined
                }
                showAction={showViewAll}
                onActionPress={handleViewAll}
                style={styles.np_heading_container}
            />
            {items.length ? (
                <CategoryGrid
                    data={items}
                    onItemPress={handleSubServicePress}
                />
            ) : (
                <NotFound
                    title={`No ${title} services available`}
                    containerStyle={styles.np_empty_state}
                    isShowAnim={false}
                />
            )}
        </View>
    );
};

export default ServiceSection;
