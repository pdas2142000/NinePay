/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { listItemDataProps } from '../model/contactUs.model';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ContactUsScreenStyles as styles } from './styles';

const ListData: React.FC<listItemDataProps> = ({ data }) => {
    return (
        <View style={styles.np_list_item_box}>
            <View style={styles.np_file_name_box}>
                <Text style={styles.np_file_name_text}>{data?.title}</Text>
                <Text style={styles.np_file_size_text}>{data?.value}</Text>
            </View>
            <RightIcon {...IconProps(20)} fill={colors.np_primary} />
        </View>
    );
};

export default ListData;
