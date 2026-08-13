import { View, Text } from 'react-native';
import React, { useMemo } from 'react';
import useWalletHistoryViewModel from '../viewmodel/useWalletHistoryViewModel';
import { WalletHistoryScreenStyles as styles } from './styles';
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import HistorySkeleton from './history-skeleton/HistorySkeleton';
import NotFound from '@comp/not-found';
import { AnimatedFlatList } from '@comp/animated-list';
import { navigate } from '@navigation/navigationService';
import { formatDate, formatWithCommas, timeFormatter } from '@utils';
import { colors, IconProps } from '@theme';
import RupeeIcon from '@svgs/rupee.svg';
import HistoryFilterContent from './history-filter';
import ActionListCard from '@comp/action-list-card';

const WalletHistoryScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        onRefresh,
        refreshing,
        transactionHistoryLoading,
        transactionHistoryError,
        updatedTransactionHistory,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        hasActiveFilter,
        clearFilter,
        filterModal,
        // modalOpen,
        setFilterModal,
        filterData,
        setFilterData,
    } = useWalletHistoryViewModel();

    const filterConfig = useMemo(() => {
        if (transactionHistoryLoading || !updatedTransactionHistory) {
            return undefined;
        }
        return {
            visible: filterModal,
            setVisible: setFilterModal,
            title: 'Filter',
            hasActiveFilter,
            onClearFilter: clearFilter,
            content: (
                <HistoryFilterContent
                    {...{
                        setFilterData,
                        setFilterModal,
                        filterData,
                    }}
                />
            ),
        };
    }, [
        updatedTransactionHistory,
        transactionHistoryLoading,
        filterModal,
        hasActiveFilter,
        filterData,
        clearFilter,
        setFilterData,
        setFilterModal,
    ]);

    return (
        <ContentLayout
            {...{
                screenName: 'Wallet Transactions',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
                contentStyle: styles.np_container,
                enableRefresh: true,
                onRefresh: onRefresh,
                refreshing: refreshing,
                isScrollWhenLoading: transactionHistoryLoading,
                onLoadMore: fetchNextPage,
                hasNextPage,
                loadingMore: isFetchingNextPage,
                filterConfig,
            }}
        >
            <DataStateWrapper
                isLoading={transactionHistoryLoading}
                isError={transactionHistoryError}
                isEmpty={updatedTransactionHistory?.length === 0}
                loadingComponent={<HistorySkeleton />}
                emptyComponent={
                    <NotFound
                        {...{
                            title: 'No transactions yet. Your history will appear here.',
                            containerStyle: styles.np_not_found_container,
                        }}
                    />
                }
            >
                <AnimatedFlatList
                    data={updatedTransactionHistory || []}
                    keyExtractor={(item) => item?.txnId?.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        const isCredit = item?.txnType === 'CREDIT';
                        const transactionColor = isCredit
                            ? colors.np_green
                            : colors.np_error;
                        const TransactionInfo = {
                            status: item?.txnStatus,
                            referenceId: item?.externalCustomId,
                            transactionId: item?.txnCustomeId,
                            transactionType: item?.txnType,
                            amount: item?.amount,
                            date: item?.createdAt,
                            updatedBalance: item?.updatedBalance,
                            remarks: item?.remarks,
                        };
                        return (
                            <ActionListCard
                                title={item?.walletType || 'Wallet transaction'}
                                onPress={() =>
                                    navigate('TransactionHistoryScreen', {
                                        transactionInfo: TransactionInfo,
                                    })
                                }
                                accessibilityLabel="Open wallet transaction details"
                                leadingStyle={{
                                    backgroundColor: transactionColor + '0A',
                                    borderColor: transactionColor + '17',
                                }}
                                leading={
                                    <item.Icon
                                        {...IconProps(item?.size ?? 22)}
                                        fill={transactionColor}
                                    />
                                }
                                titleAccessory={
                                    <View
                                        style={[
                                            styles.np_type_badge,
                                            {
                                                backgroundColor:
                                                    transactionColor + '0D',
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.np_type_text,
                                                { color: transactionColor },
                                            ]}
                                        >
                                            {isCredit ? 'Credited' : 'Debited'}
                                        </Text>
                                    </View>
                                }
                                subtitleContent={
                                    <View style={styles.np_subtitle_box}>
                                        <Text
                                            style={styles.np_transaction_id}
                                            numberOfLines={1}
                                            ellipsizeMode="middle"
                                        >
                                            {item?.txnCustomeId ?? '--'}
                                        </Text>
                                        <Text style={styles.np_date_text}>
                                            {formatDate(
                                                item?.createdAt,
                                                'Do MMM YYYY',
                                            )}{' '}
                                            • {timeFormatter(item?.createdAt)}
                                        </Text>
                                    </View>
                                }
                                stackTrailing
                                showChevron
                                trailing={
                                    <View style={styles.np_amount_box}>
                                        <RupeeIcon
                                            {...IconProps(10.5)}
                                            fill={transactionColor}
                                        />
                                        <Text
                                            style={[
                                                styles.np_amount,
                                                { color: transactionColor },
                                            ]}
                                        >
                                            {formatWithCommas(
                                                item?.amount ?? 0,
                                            )}
                                        </Text>
                                    </View>
                                }
                            />
                        );
                    }}
                    scrollEnabled={false}
                    itemSpacing={12}
                />
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default WalletHistoryScreen;
