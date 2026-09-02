import React from 'react';

import { AnimatedFlatList } from '@comp/animated-list';
import RequestListCard from '@comp/request-list-card';
import { navigate } from '@navigation/navigationService';
import { formatDate, formatText } from '@utils';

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
            const category = formatText(
                type === 'WITHDRAWAL'
                    ? item?.bankName ?? 'Withdrawal'
                    : item?.category ??
                          item?.paymentMode ??
                          item?.pgType ??
                          '--',
            ).toUpperCase();
            const title = formatText(
                item?.customeWithdrawRequestId ??
                    item?.subCategory ??
                    item?.customeRechargeRequestId ??
                    item?.orderId ??
                    '--',
            ).toUpperCase();
            const subtitle =
                type === 'WITHDRAWAL'
                    ? `₹${item?.amount ?? 0} • ${item?.bankName ?? '--'}`
                    : 'Tap to view request details and updates';

            return (
                <RequestListCard
                    category={category}
                    date={formatDate(item?.createdAt, 'Do MMM YYYY')}
                    title={title}
                    subtitle={subtitle}
                    status={getStatusText(status)}
                    statusColor={getStatusColor(status)}
                    accessibilityLabel={`Open ${category} request`}
                    onPress={() =>
                        navigate('TrackDetailsScreen', {
                            id:
                                type === 'RECHARGE'
                                    ? item?.rechargeRequestId ?? item?.orderId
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
