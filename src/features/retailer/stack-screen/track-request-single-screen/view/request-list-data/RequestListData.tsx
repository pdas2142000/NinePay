/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Local Import */
import { formatDate, formatText } from '@utils';
import { navigate } from '@navigation/navigationService';
import { RequestListDataProps } from '../../model/trackRequestSingle.model';

/**Components */
import PulseButton from '@comp/pulse-button';
import { AnimatedFlatList } from '@comp/animated-list';

/**Styles */
import { colors, IconProps } from '@theme';
import { RequestListDataStyles as styles } from './styles';

/** Main Export */
const RequestListData: React.FC<RequestListDataProps> = ({
    type,
    ListData,
    headerType,
    getStatusText,
    getStatusColor,
}) => (

    <AnimatedFlatList
        data={ListData || []}
        keyExtractor={(item, index) =>
            item?.ticketId ??
            item?.rechargeRequestId ??
            item?.orderId ??
            index.toString()
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
            const status = item?.status ?? item?.transactionPaymentStatus;
            const title = formatText(
                item?.category ?? item?.paymentMode ?? item?.pgType ?? '--',
            ).toUpperCase();
            const description = formatText(
                item?.subCategory ??
                item?.customeRechargeRequestId ??
                item?.orderId ??
                '--',
            ).toUpperCase();

            return (
                <TouchableOpacity
                    activeOpacity={0.75}
                    style={styles.np_request_card}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ${title} request`}
                    onPress={() =>
                        navigate('TrackDetailsScreen', {
                            id:
                                type === 'RECHARGE'
                                    ? item?.rechargeRequestId ?? item?.orderId
                                    : type === 'SUPPORT'
                                        ? item?.ticketId
                                        : null,
                            ref: item?.ticketRef,
                            type,
                            headerType,
                        })
                    }
                >
                    <View style={styles.np_card_top_row}>
                        <View style={styles.np_type_badge}>
                            <Text style={styles.np_type_text}>{title}</Text>
                        </View>
                        <Text style={styles.np_date_text}>
                            {formatDate(item?.createdAt, 'Do MMM YYYY')}
                        </Text>
                    </View>
                    <View style={styles.np_card_body}>
                        <View style={styles.np_request_copy}>
                            <Text
                                style={styles.np_request_reference}
                                numberOfLines={1}
                                ellipsizeMode="middle"
                            >
                                {description}
                            </Text>
                            <Text style={styles.np_request_hint}>
                                Tap to view request details and updates
                            </Text>
                        </View>
                        <View style={styles.np_card_action}>
                            <PulseButton
                                color={getStatusColor(status)}
                                value={getStatusText(status)}
                                size={5}
                            />
                            <View style={styles.np_direction_box}>
                                <RightIcon
                                    {...IconProps(14)}
                                    fill={colors.np_primary}
                                />
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            );
        }}
        scrollEnabled={false}
        itemSpacing={12}
    />
);

export default RequestListData;