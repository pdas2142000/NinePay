import { View, Text } from 'react-native';
import React, { useMemo } from 'react';
import useWalletHistoryViewModel from '../viewmodel/useWalletHistoryViewModel';
import { WalletHistoryScreenStyles as styles } from './styles';
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import HistorySkeleton from './history-skeleton/HistorySkeleton';
import NotFound from '@comp/not-found';
import { AnimatedFlatList } from '@comp/animated-list';
import ListItem from '@comp/list-item';
import { navigate } from '@navigation/navigationService';
import ListItemData from '@comp/list-item-data';
import { formatDate, formatWithCommas, timeFormatter } from '@utils';
import { colors, IconProps } from '@theme';
import RupeeIcon from '@svgs/rupee.svg';
import HistoryFilterContent from './history-filter';
import RightIcon from '@svgs/angle-right.svg';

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
                            <ListItem
                                {...{
                                    onPress: () => {
                                        navigate('TransactionHistoryScreen', {
                                            transactionInfo: TransactionInfo,
                                        });
                                    },
                                    data: item,
                                    isLeftBoxShow: true,
                                }}
                            >
                                <View style={styles.np_list_content}>
                                    <ListItemData
                                        {...{
                                            title: item?.walletType,
                                            description:
                                                item?.txnCustomeId ?? '--',
                                            lineNo: 1,
                                            type: 'history',
                                            other: `${
                                                item?.txnType === 'CREDIT'
                                                    ? 'Credited'
                                                    : 'Debited'
                                            }`,
                                        }}
                                    >
                                        <View style={styles.np_list_right_box}>
                                            <View
                                                style={
                                                    styles.np_amount_box_container
                                                }
                                            >
                                                <View
                                                    style={styles.np_amount_box}
                                                >
                                                    <RupeeIcon
                                                        {...IconProps(10)}
                                                        fill={
                                                            item?.color ??
                                                            colors.np_primary
                                                        }
                                                    />
                                                    <Text
                                                        style={[
                                                            styles.np_amount,
                                                            {
                                                                color:
                                                                    item?.color ??
                                                                    colors.np_primary,
                                                            },
                                                        ]}
                                                    >
                                                        {formatWithCommas(
                                                            item?.amount ?? 0,
                                                        )}
                                                    </Text>
                                                </View>
                                            </View>
                                            <View style={styles.np_issue_box}>
                                                <Text
                                                    style={
                                                        styles.np_issue_date_time
                                                    }
                                                >
                                                    {formatDate(
                                                        item?.createdAt,
                                                        'Do MMM YYYY',
                                                    )}
                                                </Text>
                                                <View style={styles.np_dot} />
                                                <Text
                                                    style={
                                                        styles.np_issue_date_time
                                                    }
                                                >
                                                    {timeFormatter(
                                                        item?.createdAt,
                                                    )}
                                                </Text>
                                            </View>
                                        </View>
                                    </ListItemData>
                                    <View style={styles.np_more_info_box}>
                                        <Text style={styles.np_more_info_text}>
                                            More information
                                        </Text>
                                        <RightIcon
                                            {...IconProps(15)}
                                            fill={colors.np_primary}
                                        />
                                    </View>
                                </View>
                            </ListItem>
                        );
                    }}
                    scrollEnabled={false}
                    itemSpacing={15}
                />
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default WalletHistoryScreen;
