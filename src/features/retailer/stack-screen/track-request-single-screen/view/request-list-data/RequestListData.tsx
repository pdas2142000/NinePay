import React from 'react';

import { AnimatedFlatList } from '@comp/animated-list';
import RequestListCard from '@comp/request-list-card';
import { navigate } from '@navigation/navigationService';
import { formatDate, formatText, formatWithCommas } from '@utils';

import type { RequestListDataProps } from '../../model/trackRequestSingle.model';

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
            item?.withdrawRequestId ??
            item?.orderId ??
            index.toString()
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
            const status = item?.status ?? item?.transactionPaymentStatus;
            const isWithdrawal = type === 'WITHDRAWAL';
            const isRecharge = type === 'RECHARGE';
            const isPaymentRequest = type === 'PAYMENT_REQUEST';
            const bankName = formatText(
                item?.bankName ?? 'Withdrawal',
            ).toUpperCase();
            const requestCategory = formatText(
                item?.category ?? item?.paymentMode ?? 'Online Recharge',
            ).toUpperCase();
            const category = isWithdrawal
                ? `₹${item?.amount ?? 0}`
                : isRecharge
                ? `₹${formatWithCommas(item?.amount ?? 0)}`
                : isPaymentRequest
                ? 'Payment Request'
                : requestCategory;
            const title = formatText(
                (isPaymentRequest ? item?.cmsTxnId : undefined) ??
                    item?.customeWithdrawRequestId ??
                    item?.subCategory ??
                    item?.customeRechargeRequestId ??
                    item?.orderId ??
                    '--',
            ).toUpperCase();
            const subtitle = isWithdrawal
                ? `${bankName} • ${item?.beneficiaryName ?? '--'}`
                : isRecharge
                ? requestCategory
                : isPaymentRequest
                ? `₹${formatWithCommas(item?.amount ?? 0)} • Collection No: ${
                      item?.collectionNumber ?? '--'
                  }`
                : 'Tap to view request details and updates';

            return (
                <RequestListCard
                    category={category}
                    date={formatDate(
                        isPaymentRequest ? item?.submittedAt : item?.createdAt,
                        'Do MMM YYYY',
                    )}
                    title={title}
                    subtitle={subtitle}
                    status={getStatusText(status)}
                    statusColor={getStatusColor(status)}
                    accessibilityLabel={`Open ${category} request`}
                    onPress={
                        isPaymentRequest
                            ? undefined
                            : () =>
                                  navigate('TrackDetailsScreen', {
                                      id:
                                          type === 'RECHARGE'
                                              ? item?.rechargeRequestId ??
                                                item?.orderId
                                              : type === 'SUPPORT'
                                              ? item?.ticketId
                                              : item?.withdrawRequestId ?? null,
                                      ref: item?.ticketRef,
                                      type,
                                      headerType,
                                  })
                    }
                />
            );
        }}
        scrollEnabled={false}
        itemSpacing={12}
    />
);

export default RequestListData;
