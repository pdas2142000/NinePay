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
    TotalListItemCount: totalListItemCount,
}) => {
    const transactions = transactionHistoryData ?? [];

    return (
        <>
            <View style={styles.np_transactions_box}>
                <SectionHeader
                    title="Recent Activities"
                    subtitle={`${totalListItemCount} ${
                        totalListItemCount === 1
                            ? 'transaction'
                            : 'transactions'
                    }`}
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
                        const title =
                            item.orderId ??
                            item.customeRechargeRequestId ??
                            'N/A';
                        const subtitle = formatText(
                            item.paymentMode ?? 'GATEWAY',
                        ).toUpperCase();

                        return (
                            <RequestListCard
                                category={category}
                                date={formatDate(item.createdAt, 'Do MMM YYYY')}
                                title={title}
                                subtitle={subtitle}
                                status={getStatusText(status)}
                                statusColor={getStatusColor(status)}
                                onPress={() =>
                                    navigate('TrackDetailsScreen', {
                                        id:
                                            item.rechargeRequestId ??
                                            item.orderId,
                                        type: 'RECHARGE',
                                        headerType: item.orderId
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
