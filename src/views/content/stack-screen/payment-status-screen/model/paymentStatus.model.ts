import { RouteProp } from '@react-navigation/native';
export interface accountDetailsType {
    label: string;
    value: string;
    status?: string;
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
        status: string;
    };
};

export type PaymentStatusRouteProp = RouteProp<
    RootStackParamList,
    'PaymentStatus'
>;
