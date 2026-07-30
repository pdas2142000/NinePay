/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';
import {
    TransactionHistoryItem,
    TransactionHistoryResponse,
} from '@models/content-models/history/history.modal';
import { colors, IconProps } from '../../../../../theme';
import {
    dateFormatter,
    formatWithCommas,
    timeFormatter,
} from '../../../../../utils';
import { navigate } from '../../../../../navigation/navigationService';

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

type TransactionsProps = {
    updatedTransactionHistory?: TransactionHistoryItem[];
    transactionHistoryLoading: boolean;
    transactionHistoryData?: TransactionHistoryResponse;
};

/**Main Export */
const Transactions: React.FC<TransactionsProps> = ({
    updatedTransactionHistory,
    transactionHistoryLoading,
    transactionHistoryData,
}) => {
    return (
        <>
            <View style={styles.np_transactions_box}>
                <ListHeader
                    {...{
                        title: 'Recent Transactions',
                        onPress: () => {
                            navigate('HistoryScreen');
                        },
                        isRightView:
                            (transactionHistoryData?.data.length ?? 0) > 5,
                    }}
                />
            </View>
            <DataStateWrapper
                isLoading={transactionHistoryLoading}
                isEmpty={transactionHistoryData?.data?.length === 0}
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
                    data={(updatedTransactionHistory || []).slice(0, 5)}
                    keyExtractor={(item) => item?.txnId?.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <ListItem
                            {...{
                                onPress: () => {
                                    navigate('TransactionDetailsScreen', {
                                        Data: item,
                                    });
                                },
                                data: item,
                                isLeftBoxShow: true,
                            }}
                        >
                            <ListItemData
                                {...{
                                    title: item?.walletType,
                                    discription: item?.txnCustomeId ?? '',
                                    lineNo: 1,
                                    type: 'history',
                                    other: `${item?.txnType} ${item?.txnStatus}`,
                                }}
                            >
                                <View style={styles.np_list_right_box}>
                                    <View
                                        style={styles.np_amount_box_container}
                                    >
                                        <View
                                            style={
                                                styles.np_amount_box_transaction
                                            }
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
                                        <Text style={styles.np_issue_date_time}>
                                            {dateFormatter(item?.createdAt)}
                                        </Text>
                                        <View style={styles.np_dot} />
                                        <Text style={styles.np_issue_date_time}>
                                            {timeFormatter(item?.createdAt)}
                                        </Text>
                                    </View>
                                </View>
                            </ListItemData>
                        </ListItem>
                    )}
                    scrollEnabled={false}
                    itemSpacing={15}
                />
            </DataStateWrapper>
            {/* {transactionHistoryLoading ? (
                <LoaderBox />
            ) : (transactionHistoryData?.data?.length ?? 0) > 0 ? (
                <View style={styles.np_transactions_list_container}>
                    {transactionHistoryData?.data
                        ?.slice(0, 5)
                        ?.map((item, index) => {
                            return (
                                <AnimateView
                                    key={index}
                                    translateY={20}
                                    opacityValue={1}
                                    initialScale={0.96}
                                    scale={1}
                                    duration={450}
                                    delay={index * 100}
                                >
                                    
                                    <Text>helo</Text>
                                </AnimateView>
                            );
                        })}
                </View>
            ) : (
                <NotFound
                    {...{
                        title: 'No transactions found. Your transaction history will appear here once transactions are available',
                    }}
                />
            )} */}
        </>
    );
};

export default Transactions;
