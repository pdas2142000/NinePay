/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';

/**Components */
import List from '../../../../../components/common/list/List';
import ListHeader from '../../../../../components/common/list-header/ListHeader';
import AnimateView from '../../../../../components/common/animate-view/AnimateView';
import { navigate } from '../../../../../navigation/navigationService';
import { useTransactionHistory } from '../../../../../services/content/history/history.query';
import { useAuth } from '../../../../../context/auth-context/AuthContext';
import LoaderBox from '@comp/loader-box/LoaderBox';
import NotFound from '@comp/not-found/NotFound';

/**Main Export */
const Transactions: React.FC = () => {
    const { userId } = useAuth();
    const {
        data: transactionHistoryData,
        isLoading: transactionHistoryLoading,
    } = useTransactionHistory({ userId });
    return (
        <>
            <ListHeader
                {...{
                    title: 'Recent Transactions',
                    onPress: () => {
                        navigate('TransactionHistoryScreen');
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
                                    <List
                                        {...{
                                            Data: item,
                                        }}
                                    />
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

type TransactionItem = {
    id: number;
    title: string;
    description: string;
    amount: number;
    date: string;
    time: string;
    status?: 'PENDING' | 'FAILED' | 'SUCCESS' | 'DEBITED' | 'CREDETED';
};

export const TransactionsData: TransactionItem[] = [
    {
        id: 1,
        title: 'AEPS',
        description: 'TXN ID: 123456789',
        amount: 1000,
        date: '22nd May',
        time: '10:00 AM',
        status: 'CREDETED',
    },
    {
        id: 2,
        title: 'Recharge',
        description: 'TXN ID: 987654321',
        amount: 500,
        date: '22nd May',
        time: '11:00 AM',
        status: 'DEBITED',
    },
    {
        id: 3,
        title: 'DMT',
        description: 'TXN ID: 456789123',
        amount: 1500,
        date: '22nd May',
        time: '12:00 AM',
        status: 'FAILED',
    },
    {
        id: 4,
        title: 'Recharge',
        description: 'TXN ID: 321654987',
        amount: 500,
        date: '21st May',
        time: '10:00 AM',
        status: 'PENDING',
    },
    {
        id: 5,
        title: 'Refund',
        description: 'TXN ID: 654321987',
        amount: 2000,
        date: '21st May',
        time: '10:00 AM',
        status: 'CREDETED',
    },
    {
        id: 6,
        title: 'Recharge',
        description: 'TXN ID: 987654321',
        amount: 500,
        date: '21st May',
        time: '10:00 AM',
        status: 'PENDING',
    },
    {
        id: 7,
        title: 'AEPS',
        description: 'TXN ID: 741852963',
        amount: 1200,
        date: '20th May',
        time: '09:30 AM',
        status: 'CREDETED',
    },
    {
        id: 8,
        title: 'DMT',
        description: 'TXN ID: 852963741',
        amount: 2500,
        date: '20th May',
        time: '11:15 AM',
        status: 'DEBITED',
    },
    {
        id: 9,
        title: 'Recharge',
        description: 'TXN ID: 963741852',
        amount: 399,
        date: '20th May',
        time: '01:45 PM',
        status: 'CREDETED',
    },
    {
        id: 10,
        title: 'Refund',
        description: 'TXN ID: 159753486',
        amount: 1800,
        date: '19th May',
        time: '03:20 PM',
        status: 'PENDING',
    },
    {
        id: 11,
        title: 'AEPS',
        description: 'TXN ID: 357951486',
        amount: 3000,
        date: '19th May',
        time: '04:00 PM',
        status: 'CREDETED',
    },
    {
        id: 12,
        title: 'DMT',
        description: 'TXN ID: 486159753',
        amount: 2200,
        date: '18th May',
        time: '10:10 AM',
        status: 'FAILED',
    },
    {
        id: 13,
        title: 'Recharge',
        description: 'TXN ID: 753486159',
        amount: 249,
        date: '18th May',
        time: '12:25 PM',
        status: 'DEBITED',
    },
    {
        id: 14,
        title: 'Refund',
        description: 'TXN ID: 951357486',
        amount: 950,
        date: '18th May',
        time: '05:30 PM',
        status: 'CREDETED',
    },
    {
        id: 15,
        title: 'AEPS',
        description: 'TXN ID: 258369147',
        amount: 5000,
        date: '17th May',
        time: '09:00 AM',
        status: 'PENDING',
    },
    {
        id: 16,
        title: 'DMT',
        description: 'TXN ID: 147258369',
        amount: 1750,
        date: '17th May',
        time: '02:40 PM',
        status: 'CREDETED',
    },
];
