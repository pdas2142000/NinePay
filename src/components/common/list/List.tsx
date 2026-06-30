/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { ListStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';
import { formatWithCommas } from '../../../utils/formatWithCommas';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import ArrowUpIcon from '@svgs/arrow-up.svg';
// import PendingIcon from '@svgs/pending.svg';
// import FailedIcon from '@svgs/circle-cross.svg';
import { TransactionHistoryItem } from '@models/content-models/history/history.modal';
import { dateFormatter, timeFormatter } from '../../../utils/dateFormat';
import { navigate } from '../../../navigation/navigationService';

/**Types */
interface ListProps {
    Data: TransactionHistoryItem;
}

/**Main export */
const List: React.FC<ListProps> = ({ Data }) => {
    const status = Data?.txnType;

    const transform =
        status === 'CREDIT'
            ? [{ rotate: '-135deg' }]
            : status === 'DEBIT'
            ? [{ rotate: '45deg' }]
            : [{ rotate: '0deg' }];
    const iconColor =
        status === 'DEBIT'
            ? colors.np_error
            : status === 'CREDIT'
            ? colors.np_green
            : colors.np_text;
    // : status === 'FAILED'
    // ? colors.np_error
    // : status === 'PENDING'
    // ? colors.np_orange
    // : colors.np_text;

    // const Icon =
    //     status === 'PENDING'
    //         ? PendingIcon
    //         : status === 'FAILED'
    //         ? FailedIcon
    //         : ArrowUpIcon;

    const iconSize = status === 'CREDIT' || status === 'DEBIT' ? 23 : 21;

    const onDetailsScreen = () => {
        navigate('TransactionDetailsScreen', { Data });
    };

    return (
        <TouchableOpacity
            onPress={onDetailsScreen}
            activeOpacity={0.8}
            style={styles.np_container}
        >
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
                        {(status === 'DEBIT' || status === 'CREDIT') && (
                            <View
                                style={[
                                    styles.np_icon_dot,
                                    { backgroundColor: iconColor },
                                ]}
                            />
                        )}

                        {/* <Icon {...IconProps(iconSize)} fill={iconColor} /> */}
                        <ArrowUpIcon
                            {...IconProps(iconSize)}
                            fill={iconColor}
                        />
                    </View>
                </View>
                <View style={{ flexShrink: 1 }}>
                    <Text style={styles.np_list_title}>{Data?.walletType}</Text>
                    <Text
                        style={styles.np_list_description}
                        numberOfLines={1}
                        ellipsizeMode="middle"
                    >
                        {Data?.txnCustomId}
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
                    <Text style={styles.np_issue_date_time}>
                        {dateFormatter(Data?.createdAt)}
                    </Text>
                    <View style={styles.np_dot} />
                    <Text style={styles.np_issue_date_time}>
                        {timeFormatter(Data?.createdAt)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default List;
