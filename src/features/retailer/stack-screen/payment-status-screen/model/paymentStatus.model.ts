/**Library */
import { RouteProp } from '@react-navigation/native';

export interface accountDetailsType {
    label: string;
    value: string;
    status?:
        | 'SUCCESS'
        | 'FAILED'
        | 'INITIATED'
        | 'PENDING'
        | 'PAYMENT_FORM_CREATED';
    isCopy?: boolean;
    handleCopy?: (text: string) => void;
}

export interface AccountInfoRowProps {
    item: accountDetailsType;
    showDivider?: boolean;
}

type RootStackParamList = {
    PaymentStatus: {
        orderId: string;
        type: 'VIEW_TRANSACTION';
    };
};

export type PaymentStatusRouteProp = RouteProp<
    RootStackParamList,
    'PaymentStatus'
>;

export interface PaymentStatusApiProps {
    userId: string | null;
    orderId: string;
}
