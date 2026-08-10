import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import CategoryGrid from '@comp/category-grid';
import type { CategoryGridItem } from '@comp/category-grid';
import { useToast } from '@store/toast/toast.selector';
import { HomeCategories } from '../../helper/home.helper';
import { CategoriesStyles as styles } from './styles';
import { navigate } from '@navigation/navigationService';

const Categories: React.FC = () => {
    const { showToast } = useToast();

    const handleCategoryPress = (item: CategoryGridItem) => {
        const categoryName = item.title.replace('\n', ' ');

        showToast('info', `${categoryName} is work in progress`);
    };

    return (
        <>
            <View style={styles.np_heading_container}>
                <Text style={styles.np_heading}>Categories</Text>
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="View all services"
                    activeOpacity={0.6}
                    hitSlop={8}
                    onPress={() => navigate('ServicesScreen')}
                >
                    <Text style={styles.np_view_all_text}>View All</Text>
                </TouchableOpacity>
            </View>
            <CategoryGrid
                data={HomeCategories}
                onItemPress={handleCategoryPress}
            />
        </>
    );
};

export default Categories;
