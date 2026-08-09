/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { colors, IconProps } from '../../../../../theme';
import { listItemDataProps } from '../../../../../models/content-models/contact-us/contactUs.model';
import { ContactUsScreenStyles as styles } from './styles';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';
 
/**Mian Export */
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
