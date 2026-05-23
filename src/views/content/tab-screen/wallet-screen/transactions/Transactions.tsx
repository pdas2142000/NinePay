/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { WalletScreenStyles as styles } from '../styles';

/**Components */
import List from '../../../../../components/common/list/List';
import ListHeader from '../../../../../components/common/list-header/ListHeader';
import AnimateView from '../../../../../components/animate-view/AnimateView';
import { navigate } from '../../../../../navigation/navigationService';

/**Main Export */
const Transactions: React.FC = () => {
    return (
        <View>
            <ListHeader
                {...{
                    title: 'Recent Transactions',
                    onPress: () => {
                        navigate('TransactionHistoryScreen');
                    },
                }}
            />
            <View style={styles.np_transactions_list_container}>
                {TransactionsData?.map((item, index) => {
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
        </View>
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

const TransactionsData: TransactionItem[] = [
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
];
