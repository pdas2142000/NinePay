/**Library */
import { RouteProp } from '@react-navigation/native';

export interface accountDetailsType {
    label: string;
    value: string;
}
export interface AccountInfoRowProps {
    item: accountDetailsType;
    showDivider?: boolean;
}

type TransactionInfo = {
    status: string;
    referenceId: string;
    transactionId: string;
    transactionType: string;
    amount: number;
    date: string;
    updatedBalance: number;
    previousBalance?: number;
    remarks?: string;
    sourceType?: string;
};

type RootStackParamList = {
    TransactionHistoryScreen: {
        transactionInfo: TransactionInfo;
    };
};

export type TransactionHistoryRouteProp = RouteProp<
    RootStackParamList,
    'TransactionHistoryScreen'
>;
