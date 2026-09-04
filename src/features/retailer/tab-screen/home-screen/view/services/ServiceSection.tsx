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

/**Icons */
import BharatConnectIcon from '@images/bharat-connect/bc_small.svg';


export interface ServiceSectionProps {
    service: ServiceWithSubServices;
    subServiceLimit?: number;
}

const ServiceSection: React.FC<ServiceSectionProps> = ({
    service,
    subServiceLimit,
}) => {
    const {
        title,
        serviceCode,
        items,
        showViewAll,
        handleSubServicePress,
        handleViewAll,
    } = useServiceSectionViewModel(service, subServiceLimit);

    return (
        <View style={styles.np_section}>
            <SectionHeader
                title={title}
                leadingImage={
                    serviceCode === 'BBPS' ? BharatConnectIcon : undefined
                }
                showAction={showViewAll}
                onActionPress={handleViewAll}
                style={styles.np_heading_container}
            />
            {items.length ? (
                <CategoryGrid
                    data={items}
                    onItemPress={
                        handleSubServicePress
                    }
                />
            ) : (
                <NotFound
                    title={`No ${title} services available`}
                    containerStyle={styles.np_empty_state}
                    isHideAnim
                />
            )}
        </View>
    );
};

export default ServiceSection;
