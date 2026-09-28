/**React Imports */
import { View, Text } from 'react-native';
import React, { useMemo } from 'react';

/**Local Import */
import useWalletTransactionsViewModel from '../viewmodel/useWalletTransactionsViewModel';
import HistorySkeleton from './history-skeleton/HistorySkeleton';
import { navigate } from '@navigation/navigationService';
import { formatDate, formatWithCommas, timeFormatter } from '@utils';
import HistoryFilterContent from './history-filter';

/**Components */
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import { AnimatedFlatList } from '@comp/animated-list';
import ActionListCard from '@comp/action-list-card';
import SearchBar from '@comp/search-bar';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';

/**Styles */
import { WalletTransactionsScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const WalletTransactionsScreen: React.FC = () => {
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
        searchText,
        setSearchText,
        clearSearch,
    } = useWalletTransactionsViewModel();

    const filterConfig = useMemo(() => {
        if (transactionHistoryLoading || !updatedTransactionHistory) {
            return undefined;
        }
        return {
            visible: filterModal,
            setVisible: setFilterModal,
            title: 'Filter',
            placement: 'header' as const,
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
                headerBottomContent: (
                    <SearchBar
                        value={searchText}
                        onChangeText={setSearchText}
                        onClear={clearSearch}
                        placeholder="Search by transaction ID"
                        accessibilityLabel="Search by transaction ID"
                        clearAccessibilityLabel="Clear transaction ID search"
                        style={styles.np_search_bar}
                    />
                ),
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
                            previousBalance: item?.previousBalance,
                            remarks: item?.remarks,
                            sourceType: item?.sourceType,
                        };
                        return (
                            <ActionListCard
                                title={isCredit ? 'Credited' : 'Debited'}
                                titleProps={{
                                    style: { color: transactionColor },
                                }}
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
                                            {timeFormatter(item?.createdAt)}
                                        </Text>
                                    </View>
                                }
                                stackTrailing
                                footerContent={
                                    <View style={styles.np_balance_row}>
                                        <View style={styles.np_balance_column}>
                                            <Text
                                                style={styles.np_balance_label}
                                            >
                                                Opening balance
                                            </Text>
                                            <Text
                                                style={styles.np_balance_value}
                                            >
                                                {item?.previousBalance != null
                                                    ? `₹${formatWithCommas(
                                                          item.previousBalance,
                                                      )}`
                                                    : '--'}
                                            </Text>
                                        </View>
                                        <View
                                            style={styles.np_balance_divider}
                                        />
                                        <View style={styles.np_balance_column}>
                                            <Text
                                                style={styles.np_balance_label}
                                            >
                                                Closing balance
                                            </Text>
                                            <Text
                                                style={styles.np_balance_value}
                                            >
                                                {item?.updatedBalance != null
                                                    ? `₹${formatWithCommas(
                                                          item.updatedBalance,
                                                      )}`
                                                    : '--'}
                                            </Text>
                                        </View>
                                    </View>
                                }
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

export default WalletTransactionsScreen;
