import { View, Text } from 'react-native';
import React from 'react';
import { ListItemStyles as styles } from './styles';

interface ListItemProps {
    children: React.ReactNode;
    isLeftBoxShow?: boolean;
}

const ListItem: React.FC<ListItemProps> = ({
    children,
    isLeftBoxShow = false,
}) => {
    return (
        <View style={styles.np_list_box}>
            {isLeftBoxShow && (
                <View style={styles.np_list_icon_box}>
                    <Text>h</Text>
                </View>
            )}
            {children}
        </View>
    );
};

export default ListItem;
