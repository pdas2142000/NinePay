import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import CategoryGrid from '@comp/category-grid';
import type { CategoryGridItem } from '@comp/category-grid';
import { navigate } from '@navigation/navigationService';
import { useToast } from '@store/toast/toast.selector';
import { HomeBankingServices } from '../../helper/home.helper';
import { BankingServicesStyles as styles } from './styles';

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
            <View style={styles.np_heading_container}>
                <View style={styles.np_heading_left}>
                    <View style={styles.np_heading_accent} />
                    <Text style={styles.np_heading}>Banking Services</Text>
                </View>
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="View all banking services"
                    activeOpacity={0.6}
                    hitSlop={8}
                    style={styles.np_view_all_button}
                    onPress={() => navigate('ServicesScreen')}
                >
                    <Text style={styles.np_view_all_text}>View All</Text>
                </TouchableOpacity>
            </View>
            <CategoryGrid
                data={HomeBankingServices}
                onItemPress={handleServicePress}
            />
        </View>
    );
};

export default BankingServices;
