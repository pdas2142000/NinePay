/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import { HomeCategories } from '../../helper/home.helper';
import { CategoriesStyles as styles } from './styles';
import { navigate } from '@navigation/navigationService';

/**Context */
import { useToast } from '@store/toast/toast.selector';

/**Components */
import CategoryGrid from '@comp/category-grid';
import type { CategoryGridItem } from '@comp/category-grid';
import SectionHeader from '@comp/section-header';

/**Main Export */
const Categories: React.FC = () => {
    const { showToast } = useToast();

    const handleCategoryPress = (item: CategoryGridItem) => {
        const categoryName = item.title.replace('\n', ' ');

        showToast('info', `${categoryName} is work in progress`);
    };

    return (
        <View style={styles.np_section}>
            <SectionHeader
                title="Categories"
                showAction
                onActionPress={() => navigate('ServicesScreen')}
                style={styles.np_heading_container}
            />
            <CategoryGrid
                data={HomeCategories}
                onItemPress={handleCategoryPress}
            />
        </View>
    );
};

export default Categories;
