import { View, Text } from 'react-native';
import React from 'react';
import { colors, IconProps } from '../../../../theme';
import { ContactOption } from '../../../../models/content-models/contact-us/contactUs.model';
import RightIcon from '@svgs/angle-right.svg';
import { ContactUsScreenStyles as styles } from './styles';

interface listItemDataProps {
    data?: ContactOption;
}

const ListData: React.FC<listItemDataProps> = ({ data }) => {
    return (
        <View style={styles.np_list_item_box}>
            <View style={styles.np_file_name_box}>
                <Text
                    style={styles.np_file_name_text}
                    // numberOfLines={1}
                    // ellipsizeMode="tail"
                >
                    {data?.title}
                </Text>
                <Text style={styles.np_file_size_text}>{data?.value}</Text>
            </View>

            <RightIcon {...IconProps(20)} fill={colors.np_primary} />
        </View>
    );
};

export default ListData;
