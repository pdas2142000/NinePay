/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';
import { colors, IconProps } from '../../../../../../theme';
import { formatDate, formatWithCommas } from '../../../../../../utils';
import { navigate } from '../../../../../../navigation/navigationService';
import { MergedTransactionType } from '@models/content-models/wallet/wallet.model';

/**Components */
import ListHeader from '@comp/list-header/ListHeader';
import LoaderBox from '@comp/loader-box/LoaderBox';
import NotFound from '@comp/not-found/NotFound';
import DataStateWrapper from '@comp/view-state/ViewState';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';

/**Icons */
import RupeeIcon from '@svgs/rupee.svg';
import PendingIcon from '@svgs/pending.svg';
import FailedIcon from '@svgs/circle-cross.svg';
import SuccessIcon from '@svgs/verify_check.svg';

type TransactionsProps = {
    transactionHistoryLoading: boolean;
    transactionHistoryData?: MergedTransactionType[] | null;
    TotalListItemCount: number;
};

/**Main Export */
const Transactions: React.FC<TransactionsProps> = ({
    transactionHistoryLoading,
    transactionHistoryData,
    TotalListItemCount,
}) => {
    return (
        <>
            <View style={styles.np_transactions_box}>
                <ListHeader
                    {...{
                        title: 'Recent Activities',
                        subTitle: `You have ${TotalListItemCount} transactions`,
                        onClick: () => {
                            navigate('TrackRequestSingleScreen', {
                                header: 'Recharge Request',
                                type: 'RECHARGE',
                            });
                        },
                        isRightView: (transactionHistoryData?.length ?? 0) > 5,
                    }}
                />
            </View>
            <DataStateWrapper
                isLoading={transactionHistoryLoading}
                isEmpty={transactionHistoryData?.length === 0}
                loadingComponent={<LoaderBox />}
                emptyComponent={
                    <NotFound
                        {...{
                            title: 'No transactions found. Your transaction history will appear here once transactions are available',
                        }}
                    />
                }
            >
                <AnimatedFlatList
                    data={(transactionHistoryData || []).slice(0, 10)}
                    keyExtractor={(_, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }: any) => {
                        const status =
                            item?.transactionPaymentStatus || item?.status;
                        return (
                            <ListItem
                                {...{
                                    onPress: () => {
                                        navigate('TrackDetailsScreen', {
                                            id:
                                                item?.rechargeRequestId ??
                                                item?.orderId,
                                            type: 'RECHARGE',
                                            headerType: item?.chmod
                                                ? 'online'
                                                : 'manual',
                                        });
                                    },
                                    data: item,
                                    isLeftBoxShow: true,
                                    isIconShow: true,
                                    BoxIcon:
                                        status === 'SUCCESS'
                                            ? SuccessIcon
                                            : status === 'PENDING'
                                            ? PendingIcon
                                            : FailedIcon,
                                    iconColor:
                                        status === 'SUCCESS'
                                            ? colors.np_green
                                            : status === 'PENDING'
                                            ? colors.np_orange
                                            : colors.np_error,
                                    iconSize:
                                        status === 'PENDING' ||
                                        status === 'SUCCESS'
                                            ? 20
                                            : 23,
                                }}
                            >
                                <ListItemData
                                    {...{
                                        title:
                                            item?.orderId ??
                                            item?.customeRechargeRequestId ??
                                            'N/A',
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
                                            {formatWithCommas(item?.amount)}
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
        </>
    );
};

export default Transactions;
