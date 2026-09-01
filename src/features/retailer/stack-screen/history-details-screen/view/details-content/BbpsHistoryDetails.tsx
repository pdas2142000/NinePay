import React from 'react';
import { Text, View } from 'react-native';

import { AnimatedFlatList } from '@comp/animated-list';
import RequestListCard from '@comp/request-list-card';
import { navigate } from '@navigation/navigationService';
import RupeeIcon from '@svgs/rupee.svg';
import { colors, IconProps } from '@theme';
import { formatDate, formatText, formatWithCommas } from '@utils';

import type { BbpsHistoryDetailsProps } from '../../model/historyDetails.model';
import { HistoryDetailsScreenStyles as styles } from '../styles';

const BbpsHistoryDetails: React.FC<BbpsHistoryDetailsProps> = ({
    historyData,
}) => (
    <AnimatedFlatList
        data={historyData.filter(
            (item) => item.transactionStatus !== 'BILL_FETCHED',
        )}
        keyExtractor={(item) => item.transactionId}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        itemSpacing={12}
        contentContainerStyle={styles.np_history_list}
        renderItem={({ item }) => {
            const transactionDate =
                item.completedAt || item.initiatedAt || item.createdAt;
            const referenceId =
                item.ninepayTransctionCustomId || item.paymentRequestId;
            const amountInRupees = Number(item.amount || 0) / 100;
            const totalAmountInRupees = Number(item.totalAmount || 0) / 100;
            const statusColor =
                item.transactionStatus === 'SUCCESS'
                    ? colors.np_green
                    : item.transactionStatus === 'FAILED'
                    ? colors.np_error
                    : colors.np_orange;

            return (
                <RequestListCard
                    date={formatDate(transactionDate, 'Do MMM YYYY')}
                    title={item.billerId}
                    subtitle={referenceId}
                    status={formatText(item.transactionStatus)}
                    statusColor={statusColor}
                    accessibilityLabel={`Open ${item.billerId} bill payment details`}
                    actionMeta={
                        <View style={styles.np_amount_box}>
                            <RupeeIcon
                                {...IconProps(11)}
                                fill={colors.np_primary_dark}
                            />
                            <Text style={styles.np_amount_text}>
                                {formatWithCommas(totalAmountInRupees)}
                            </Text>
                        </View>
                    }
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
                                amount: amountInRupees,
                                convenienceFee: item.convenienceFee,
                                totalAmount: totalAmountInRupees,
                                paymentMode: item.paymentMode,
                                status: item.transactionStatus,
                                transactionDate,
                                ...(item.failureMessage
                                    ? { failureReason: item.failureMessage }
                                    : {}),
                            },
                        })
                    }
                />
            );
        }}
    />
);

export default BbpsHistoryDetails;
