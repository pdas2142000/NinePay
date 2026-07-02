/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';

/**Components */
import ListHeader from '../../../../../components/common/list-header/ListHeader';
import AnimateView from '../../../../../components/common/animate-view/AnimateView';
import { navigate } from '../../../../../navigation/navigationService';
import LoaderBox from '@comp/loader-box/LoaderBox';
import NotFound from '@comp/not-found/NotFound';
import { TransactionHistoryResponse } from '@models/content-models/history/history.modal';

type TransactionsProps = {
    transactionHistoryData?: TransactionHistoryResponse;
    transactionHistoryLoading: boolean;
};

/**Main Export */
const Transactions: React.FC<TransactionsProps> = ({
    transactionHistoryData,
    transactionHistoryLoading,
}) => {
    return (
        <>
            <ListHeader
                {...{
                    title: 'Recent Transactions',
                    onPress: () => {
                        navigate('HistoryScreen');
                    },
                    isRightView:
                        (transactionHistoryData?.data?.length ?? 0) > 5,
                }}
            />
            {transactionHistoryLoading ? (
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
                                    delay={index * 100} // stagger animation
                                >
                                    {/* <List
                                        {...{
                                            Data: item,
                                        }}
                                    /> */}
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
            )}
        </>
    );
};

export default Transactions;
