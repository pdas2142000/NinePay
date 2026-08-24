/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';
import { colors, IconProps } from '@theme';
import { formatDate } from '@utils';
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
import ActionListCard from '@comp/action-list-card';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import PendingIcon from '@svgs/pending.svg';
import FailedIcon from '@svgs/circle-cross.svg';
import SuccessIcon from '@svgs/verify-check.svg';

const MAX_RECENT_TRANSACTIONS = 10;
const SUCCESS_STATUSES = new Set(['SUCCESS', 'APPROVED']);

const getTransactionAppearance = (status?: string | null) => {
    if (status && SUCCESS_STATUSES.has(status)) {
        return {
            Icon: SuccessIcon,
            color: colors.np_green,
            iconSize: 20,
        };
    }

    if (status === 'PENDING') {
        return {
            Icon: PendingIcon,
            color: colors.np_orange,
            iconSize: 20,
        };
    }

    if (status === 'CANCELLED') {
        return {
            Icon: FailedIcon,
            color: colors.np_gray,
            iconSize: 23,
        };
    }

    return {
        Icon: FailedIcon,
        color: colors.np_error,
        iconSize: 23,
    };
};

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
                        const { Icon, color, iconSize } =
                            getTransactionAppearance(status);

                        return (
                            <ActionListCard
                                title={
                                    item.orderId ??
                                    item.customeRechargeRequestId ??
                                    'N/A'
                                }
                                subtitle={formatDate(
                                    item.createdAt,
                                    'Do MMM YYYY, h:mm A',
                                )}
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
                                accessibilityLabel="Open transaction details"
                                leadingStyle={{ backgroundColor: color + '0A' }}
                                leading={
                                    <Icon
                                        {...IconProps(iconSize)}
                                        fill={color}
                                    />
                                }
                                titleProps={{ ellipsizeMode: 'middle' }}
                                trailing={
                                    <View style={styles.np_list_right_box}>
                                        <RupeeIcon
                                            {...IconProps(10.5)}
                                            fill={color}
                                        />
                                        <Text
                                            style={[
                                                styles.np_amount,
                                                { color },
                                            ]}
                                        >
                                            {item.amount ?? 0}
                                        </Text>
                                    </View>
                                }
                                stackTrailing
                                showChevron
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
