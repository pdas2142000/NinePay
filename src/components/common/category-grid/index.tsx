/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Styles */
import { IconProps } from '@theme';
import { CategoryGridStyles as styles } from './styles';

export interface CategoryGridItem {
    id: number | string;
    title: string;
    icon?: React.ComponentType<any>;
    iconText?: string;
    iconSize?: number;
    iconColor?: string;
}

interface CategoryGridProps {
    data: CategoryGridItem[];
    onItemPress?: (item: CategoryGridItem) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ data, onItemPress }) => {
    return (
        <View style={styles.np_grid}>
            {data.map((item) => {
                const Icon = item.icon;

                return (
                    <TouchableOpacity
                        key={item.id}
                        accessibilityRole="button"
                        accessibilityLabel={item.title}
                        activeOpacity={0.65}
                        style={styles.np_item}
                        onPress={() => onItemPress?.(item)}
                    >
                        <View style={styles.np_icon_container}>
                            {Icon ? (
                                <Icon
                                    {...IconProps(item.iconSize ?? 25)}
                                    {...(item.iconColor
                                        ? { fill: item.iconColor }
                                        : {})}
                                />
                            ) : (
                                <Text style={styles.np_icon_text}>
                                    {item.iconText ?? 'I'}
                                </Text>
                            )}
                        </View>
                        <Text
                            numberOfLines={2}
                            adjustsFontSizeToFit
                            minimumFontScale={0.85}
                            style={styles.np_title}
                        >
                            {item.title}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default CategoryGrid;
