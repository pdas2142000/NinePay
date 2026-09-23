/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';
import {
    formatDate,
    formatText,
    formatWithCommas,
    getStatusColor,
    getStatusText,
} from '@utils';
import { navigate } from '@navigation/navigationService';
import {
    MergedTransactionType,
    TransactionsProps,
} from '../../model/wallet.model';

/**Components */
import LoaderBox from '@comp/loader-box';
import NotFound from '@comp/not-found';
import DataStateWrapper from '@comp/view-state';
import { AnimatedFlatList } from '@comp/animated-list';
import SectionHeader from '@comp/section-header';
import RequestListCard from '@comp/request-list-card';

const MAX_RECENT_TRANSACTIONS = 10;

/**Main Export */
const Transactions: React.FC<TransactionsProps> = ({
    transactionHistoryLoading,
    transactionHistoryData,
}) => {
    const transactions = transactionHistoryData ?? [];

    return (
        <>
            <View style={styles.np_transactions_box}>
                <SectionHeader
                    title="Recent Activities"
                    subtitle="Your latest online and offline recharge activity"
                    showAction={transactions.length > 5}
                    onActionPress={() =>
                        navigate('TrackRequestSingleScreen', {
                            header: 'Recharge Request',
                            type: 'RECHARGE',
                        })
                    }
                />
            </View>
            <DataStateWrapper
                isLoading={transactionHistoryLoading}
                isEmpty={transactions.length === 0}
                loadingComponent={<LoaderBox />}
                emptyComponent={
                    <NotFound
                        {...{
                            title: 'No transactions found. Your transaction history will appear here once transactions are available',
                        }}
                    />
                }
            >
                <AnimatedFlatList<MergedTransactionType>
                    data={transactions.slice(0, MAX_RECENT_TRANSACTIONS)}
                    keyExtractor={(item, index) =>
                        item.orderId ??
                        item.rechargeRequestId ??
                        item.withdrawRequestId ??
                        item.transactionId ??
                        index.toString()
                    }
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        const status =
                            item.transactionPaymentStatus ?? item.status;
                        const category = `₹${formatWithCommas(
                            item.amount ?? 0,
                        )}`;
                        const isWithdrawal = item.requestType === 'WITHDRAWAL';
                        const title = isWithdrawal
                            ? item.customeWithdrawRequestId ??
                              item.withdrawRequestId ??
                              'N/A'
                            : item.orderId ??
                              item.customeRechargeRequestId ??
                              'N/A';
                        const subtitle = formatText(
                            item.paymentMode ?? 'Online Recharge',
                        ).toUpperCase();

                        return (
                            <RequestListCard
                                category={category}
                                date={formatDate(item.updatedAt, 'Do MMM YYYY')}
                                title={title}
                                subtitle={subtitle}
                                status={getStatusText(status)}
                                statusColor={getStatusColor(status)}
                                onPress={() =>
                                    navigate('TrackDetailsScreen', {
                                        id: isWithdrawal
                                            ? item.withdrawRequestId
                                            : item.rechargeRequestId ??
                                              item.orderId,
                                        type: isWithdrawal
                                            ? 'WITHDRAWAL'
                                            : 'RECHARGE',
                                        headerType: isWithdrawal
                                            ? undefined
                                            : item.orderId
                                            ? 'online'
                                            : 'manual',
                                    })
                                }
                                accessibilityLabel={`Open ${title} transaction`}
                            />
                        );
                    }}
                    scrollEnabled={false}
                    itemSpacing={12}
                />
            </DataStateWrapper>
        </>
    );
};

export default Transactions;
