/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { ListStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';
import { formatWithCommas } from '../../../utils/formatWithCommas';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ArrowUpIcon from '@svgs/arrow-up.svg';
import PendingIcon from '@svgs/pending.svg';
import FailedIcon from '@svgs/circle-cross.svg';

/**Types */
interface ListProps {
    Data?: {
        id: number;
        title: string;
        description: string;
        amount: number;
        date: string;
        time: string;
        status?: 'PENDING' | 'FAILED' | 'SUCCESS' | 'DEBITED' | 'CREDETED';
    };
}

/**Main export */
const List: React.FC<ListProps> = ({ Data }) => {
    const status = Data?.status;

    const transform =
        status === 'CREDETED'
            ? [{ rotate: '-135deg' }]
            : status === 'DEBITED'
            ? [{ rotate: '45deg' }]
            : [{ rotate: '0deg' }];
    const iconColor =
        status === 'DEBITED'
            ? colors.np_error
            : status === 'CREDETED'
            ? colors.np_green
            : status === 'FAILED'
            ? colors.np_error
            : status === 'PENDING'
            ? colors.np_orange
            : colors.np_text;

    const Icon =
        status === 'PENDING'
            ? PendingIcon
            : status === 'FAILED'
            ? FailedIcon
            : ArrowUpIcon;

    const iconSize = status === 'CREDETED' || status === 'DEBITED' ? 23 : 21;

    return (
        <View style={styles.np_container}>
            <View style={styles.np_list_left_box}>
                <View style={styles.np_list_icon_box}>
                    <View
                        style={[
                            styles.np_icon_box,
                            {
                                transform: transform,
                            },
                        ]}
                    >
                        {(status === 'DEBITED' || status === 'CREDETED') && (
                            <View
                                style={[
                                    styles.np_icon_dot,
                                    { backgroundColor: iconColor },
                                ]}
                            />
                        )}

                        <Icon {...IconProps(iconSize)} fill={iconColor} />
                    </View>
                </View>
                <View>
                    <Text style={styles.np_list_title}>{Data?.title}</Text>
                    <Text style={styles.np_list_description}>
                        {Data?.description}
                    </Text>
                </View>
            </View>
            <View style={styles.np_list_right_box}>
                <View style={styles.np_amount_box_container}>
                    <View style={styles.np_amount_box}>
                        <RupeeIcon {...IconProps(10)} fill={iconColor} />
                        <Text style={[styles.np_amount, { color: iconColor }]}>
                            {formatWithCommas(Data?.amount ?? 0)}
                        </Text>
                    </View>
                </View>

                <View style={styles.np_issue_box}>
                    <Text style={styles.np_issue_date_time}>{Data?.date}</Text>
                    <View style={styles.np_dot} />
                    <Text style={styles.np_issue_date_time}>{Data?.time}</Text>
                </View>
            </View>
        </View>
    );
};

export default List;
