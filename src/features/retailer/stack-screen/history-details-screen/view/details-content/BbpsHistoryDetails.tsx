import React from 'react';
import { Text, View } from 'react-native';

import ActionListCard from '@comp/action-list-card';
import ImageBox from '@comp/image-box';
import { navigate } from '@navigation/navigationService';
import { formatDate, formatWithCommas, timeFormatter } from '@utils';
import RupeeIcon from '@svgs/rupee.svg';

import type { BbpsHistoryDetailsProps } from '../../model/historyDetails.model';
import { HistoryDetailsScreenStyles as styles } from '../styles';
import { colors, IconProps } from '@theme';

const BbpsHistoryDetails: React.FC<BbpsHistoryDetailsProps> = ({
    historyData,
}) => (
    <View style={styles.np_history_list}>
        {historyData.map((item) => {
            const transactionDate =
                item.completedAt || item.initiatedAt || item.createdAt;
            const referenceId =
                item.ninepayTransctionCustomId || item.paymentRequestId;
            const statusColor =
                item.transactionStatus === 'SUCCESS'
                    ? colors.np_green
                    : item.transactionStatus === 'FAILED'
                    ? colors.np_error
                    : colors.np_orange;

            return (
                <ActionListCard
                    key={item.transactionId}
                    title={item.billerId}
                    onPress={() =>
                        navigate('TrackDetailsScreen', {
                            id: item.transactionId,
                            type: 'BBPS_HISTORY',
                            billPaymentData: {
                                ...item,
                                id: item.transactionId,
                                transactionId: item.transactionId,
                                referenceId,
                                serviceType: item.billerCategory,
                                serviceName: item.billerCategory,
                                billerName: item.billerId,
                                customerParams: [
                                    ...(item.customerMobile
                                        ? [
                                              {
                                                  label: 'Mobile Number',
                                                  key: 'customer_mobile',
                                                  value: item.customerMobile,
                                              },
                                          ]
                                        : []),
                                    ...(item.customerEmail
                                        ? [
                                              {
                                                  label: 'Email Address',
                                                  key: 'customer_email',
                                                  value: item.customerEmail,
                                              },
                                          ]
                                        : []),
                                ],
                                customerName: item.remitterName,
                                amount: item.amount,
                                convenienceFee: item.convenienceFee,
                                totalAmount: item.totalAmount,
                                paymentMode: item.paymentMode,
                                status: item.transactionStatus,
                                transactionDate,
                                ...(item.failureMessage
                                    ? { failureReason: item.failureMessage }
                                    : {}),
                            },
                        })
                    }
                    accessibilityLabel={`Open ${item.billerId} bill payment details`}
                    titleAccessory={
                        <View
                            style={[
                                styles.np_status_badge,
                                { backgroundColor: statusColor + '12' },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.np_status_text,
                                    { color: statusColor },
                                ]}
                            >
                                {item.transactionStatus}
                            </Text>
                        </View>
                    }
                    leading={
                        <View style={styles.np_service_icon}>
                            <ImageBox
                                source={require('@images/bill.png')}
                                resizeMode="contain"
                            />
                        </View>
                    }
                    subtitleContent={
                        <Text style={styles.np_date_text}>
                            {formatDate(transactionDate, 'Do MMM YYYY')} •{' '}
                            {timeFormatter(transactionDate)}
                        </Text>
                    }
                    trailing={
                        <View style={styles.np_amount_box}>
                            <RupeeIcon
                                {...IconProps(11)}
                                fill={colors.np_primary_dark}
                            />
                            <Text style={styles.np_amount_text}>
                                {formatWithCommas(item.totalAmount)}
                            </Text>
                        </View>
                    }
                    stackTrailing
                    showChevron
                />
            );
        })}
    </View>
);

export default BbpsHistoryDetails;
