import { View, Text } from 'react-native';
import React from 'react';
import { TrackRequestScreenStyles as styles } from './styles';
import { dateFormatter, formatText } from '../../../../utils';
import PluseButton from '@comp/pluse-button/PluseButton';
import { SupportTicket } from '../../../../models/content-models/track-request/trackRequest.model';

interface listItemDataProps {
    item: SupportTicket;
    getStatusColor: (status: string) => string;
}

const ListItemData: React.FC<listItemDataProps> = ({
    item,
    getStatusColor,
}) => {
    return (
        <View style={styles.np_list_box}>
            <View style={styles.np_list_left_box}>
                <View style={styles.np_list_left_inner_box}>
                    <Text style={styles.np_list_left_text}>
                        {item?.category?.toLowerCase() ?? ''}
                    </Text>
                    <View style={styles.np_dot} />
                    <Text style={[styles.np_list_left_text, styles.np_date]}>
                        {dateFormatter(item?.createdAt)}
                    </Text>
                </View>
                <Text style={styles.np_list_discription}>
                    {formatText(item?.subCategory)}
                </Text>
            </View>
            <PluseButton
                {...{
                    color: getStatusColor(item?.status),
                    value: formatText(item?.status),
                }}
            />
        </View>
    );
};

export default ListItemData;
