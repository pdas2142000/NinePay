/**React Imports */
import React from 'react';
import { View, Text } from 'react-native';

/**Local Import */
import { formatDate } from '../../../../../utils';
import { navigate } from '../../../../../navigation/navigationService';
import useTransactionHistoryViewModel from '../viewmodel/useTransactionHistoryViewModel';

/**Components */
import ListItem from '@comp/list-item/ListItem';
import NotFound from '@comp/not-found/NotFound';
import LoaderBox from '@comp/loader-box/LoaderBox';
import DataStateWrapper from '@comp/view-state/ViewState';
import ListItemData from '@comp/listItem-data/ListItemData';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';

/**Styles */
import { colors, IconProps } from '../../../../../theme';
import { TransactionHistoryScreenStyles as styles } from './styles';

/**Icon */
import RupeeIcon from '@svgs/rupee.svg';
import PendingIcon from '@svgs/pending.svg';
import ArrowDownIcon from '@svgs/arrow-down.svg';
import CircleCrossIcon from '@svgs/circle-cross.svg';

const TransactionHistoryScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        PGTransactions,
        isPGTransactionHistoryLoading,
        PGTransactionHistoryError,
        PGTransactionHistoryHasNextPage,
        PGTransactionHistoryFetchNextPage,
        PGTransactionHistoryIsFetchingNextPage,
        refreshing,
        onRefresh,
    } = useTransactionHistoryViewModel();
    return (
        <ContentLayout
            {...{
                screenName: 'Transaction History',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
                isScrollWhenLoading: isPGTransactionHistoryLoading,
                refreshing: refreshing,
                onRefresh: onRefresh,
                enableRefresh: true,
                onLoadMore: PGTransactionHistoryFetchNextPage,
                loadingMore: PGTransactionHistoryIsFetchingNextPage,
                hasNextPage: PGTransactionHistoryHasNextPage,
            }}
        >
            <View>
                <DataStateWrapper
                    isLoading={isPGTransactionHistoryLoading}
                    isEmpty={PGTransactions.length === 0}
                    loadingComponent={<LoaderBox />}
                    isError={PGTransactionHistoryError}
                    emptyComponent={
                        <NotFound
                            {...{
                                title: 'No transactions yet. Your transactions will appear here',
                            }}
                        />
                    }
                >
                    <AnimatedFlatList
                        data={PGTransactions || []}
                        keyExtractor={(item) => item?.orderId?.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => {
                            const status = item?.transactionPaymentStatus;
                            return (
                                <ListItem
                                    {...{
                                        onPress: () => {
                                            navigate('PaymentStatusScreen', {
                                                orderId: item?.orderId ?? '',
                                                type: 'VIEW_TRANSACTION',
                                            });
                                        },
                                        data: item,
                                        isLeftBoxShow: true,
                                        isIconShow: true,
                                        BoxIcon:
                                            status === 'SUCCESS'
                                                ? ArrowDownIcon
                                                : status === 'PENDING'
                                                ? PendingIcon
                                                : CircleCrossIcon,
                                        iconColor:
                                            status === 'SUCCESS'
                                                ? colors.np_green
                                                : status === 'PENDING'
                                                ? colors.np_orange
                                                : colors.np_error,
                                        iconSize:
                                            status === 'PENDING' ? 20 : 23,
                                    }}
                                >
                                    <ListItemData
                                        {...{
                                            title: item?.orderId,
                                            discription: formatDate(
                                                item?.createdAt,
                                                'Do MMM YYYY, h:mm A',
                                            ),
                                            lineNo: 1,
                                            type: 'history',
                                        }}
                                    >
                                        <View style={styles.np_list_right_box}>
                                            <RupeeIcon
                                                {...IconProps(10.5)}
                                                fill={
                                                    status === 'SUCCESS'
                                                        ? colors.np_green
                                                        : status === 'PENDING'
                                                        ? colors.np_orange
                                                        : colors.np_error
                                                }
                                            />
                                            <Text
                                                style={[
                                                    styles.np_amount,
                                                    {
                                                        color:
                                                            status === 'SUCCESS'
                                                                ? colors.np_green
                                                                : status ===
                                                                  'PENDING'
                                                                ? colors.np_orange
                                                                : colors.np_error,
                                                    },
                                                ]}
                                            >
                                                {item?.amount}
                                            </Text>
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

export default TransactionHistoryScreen;
