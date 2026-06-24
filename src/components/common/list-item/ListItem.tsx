/**React Imports */
import { View, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { ListItemStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/**Types */
interface ListItemProps {
    children: React.ReactNode;
    isLeftBoxShow?: boolean;
    onPress?: () => void;
    isDesable?: boolean;
    data?: any;
}

/**Main Export */
const ListItem: React.FC<ListItemProps> = ({
    children,
    isLeftBoxShow = false,
    onPress,
    isDesable = false,
    data,
}) => {
    const Icon = data?.Icon;
    const size = data?.size ?? 20;

    return (
        <TouchableOpacity
            style={styles.np_list_box}
            activeOpacity={0.8}
            onPress={onPress}
            disabled={isDesable}
        >
            {isLeftBoxShow && (
                <View style={styles.np_list_icon_box}>
                    <Icon {...IconProps(size)} fill={colors.np_primary} />
                </View>
            )}
            {children}
        </TouchableOpacity>
    );
};

export default ListItem;
