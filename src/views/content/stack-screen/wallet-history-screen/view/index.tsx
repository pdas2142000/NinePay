import { View, Text } from 'react-native';
import React from 'react';
import useWalletHistoryViewmodel from '../viewmodel/useWalletHistoryViewmodel';
import { WalletHistoryScreenStyles as styles } from './styles';
import ContentLayout from '@layout/content-layout/ContentLayout';
import DataStateWrapper from '@comp/view-state/ViewState';
import HistorySkeleton from './history-skeleton/HistorySkeleton';
import NotFound from '@comp/not-found/NotFound';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import { navigate } from '../../../../../navigation/navigationService';
import ListItemData from '@comp/listItem-data/ListItemData';
import {
    formatDate,
    formatWithCommas,
    timeFormatter,
} from '../../../../../utils';
import { colors, IconProps } from '../../../../../theme';
import RupeeIcon from '@svgs/rupee.svg';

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
    } = useWalletHistoryViewmodel();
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
            }}
        >
            <View>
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
                            };
                            return (
                                <ListItem
                                    {...{
                                        onPress: () => {
                                            navigate(
                                                'TransactionHistoryScreen',
                                                {
                                                    transactionInfo:
                                                        TransactionInfo,
                                                },
                                            );
                                        },
                                        data: item,
                                        isLeftBoxShow: true,
                                    }}
                                >
                                    <ListItemData
                                        {...{
                                            title: item?.walletType,
                                            discription:
                                                item?.externalCustomId ?? '--',
                                            lineNo: 1,
                                            type: 'history',
                                            other: `${item?.txnType} ${item?.txnStatus}`,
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
                                </ListItem>
                            );
                        }}
                        scrollEnabled={false}
                        itemSpacing={15}
                    />
                </DataStateWrapper>
            </View>
        </ContentLayout>
    );
};

export default WalletHistoryScreen;
