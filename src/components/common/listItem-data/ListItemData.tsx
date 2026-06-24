/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { ListItemDataStyles as styles } from './styles';

/**Types */
interface listItemDataProps {
    children: React.ReactNode;
    title?: string;
    discription?: string;
    dateTime?: string;
}

/**Main Export */
const ListItemData: React.FC<listItemDataProps> = ({ children, ...data }) => {
    return (
        <View style={styles.np_list_box}>
            <View style={styles.np_list_left_box}>
                <View style={styles.np_list_left_inner_box}>
                    <Text style={styles.np_list_left_text}>
                        {data?.title ?? ''}
                    </Text>
                    <View style={styles.np_dot} />
                    <Text style={[styles.np_list_left_text, styles.np_date]}>
                        {data?.dateTime ?? ''}
                    </Text>
                </View>
                <Text
                    style={styles.np_list_discription}
                    numberOfLines={2}
                    ellipsizeMode="tail"
                >
                    {data?.discription ?? ''}
                </Text>
            </View>
            {/* <PluseButton
                {...{
                    color: getStatusColor(item?.status),
                    value: formatText(item?.status),
                }}
            /> */}
            {children}
        </View>
    );
};

export default ListItemData;
