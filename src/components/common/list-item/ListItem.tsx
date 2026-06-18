import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { ListItemStyles as styles } from './styles';
import { navigate } from 'src/navigation/navigationService';

interface ListItemProps {
    children: React.ReactNode;
    isLeftBoxShow?: boolean;
    screenName?: any;
    params?: {
        id: number;
    };
}

const ListItem: React.FC<ListItemProps> = ({
    children,
    isLeftBoxShow = false,
    screenName,
    params,
}) => {
    return (
        <TouchableOpacity
            style={styles.np_list_box}
            activeOpacity={0.8}
            onPress={() => navigate(screenName, params)}
        >
            {isLeftBoxShow && (
                <View style={styles.np_list_icon_box}>
                    <Text>h</Text>
                </View>
            )}
            {children}
        </TouchableOpacity>
    );
};

export default ListItem;
