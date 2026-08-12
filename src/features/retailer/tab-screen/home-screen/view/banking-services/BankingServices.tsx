import React from 'react';
import { View } from 'react-native';

import CategoryGrid from '@comp/category-grid';
import type { CategoryGridItem } from '@comp/category-grid';
import { navigate } from '@navigation/navigationService';
import { useToast } from '@store/toast/toast.selector';
import { HomeBankingServices } from '../../helper/home.helper';
import { BankingServicesStyles as styles } from './styles';
import SectionHeader from '@comp/section-header';

const BankingServices: React.FC = () => {
    const { showToast } = useToast();

    const handleServicePress = (item: CategoryGridItem) => {
        if (item.id === 'more-banking') {
            navigate('ServicesScreen');
            return;
        }
        const serviceName = item.title.replace('\n', ' ');
        showToast('info', `${serviceName} is work in progress`);
    };

    return (
        <View style={styles.np_section}>
            <SectionHeader
                title="Banking Services"
                showAction
                onActionPress={() => navigate('ServicesScreen')}
                style={styles.np_heading_container}
            />
            <CategoryGrid
                data={HomeBankingServices}
                onItemPress={handleServicePress}
            />
        </View>
    );
};

export default BankingServices;
