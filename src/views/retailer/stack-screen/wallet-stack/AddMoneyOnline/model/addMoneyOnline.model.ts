import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';
import { RouteProp } from '@react-navigation/native';

export interface RechargeWalletOnlineformValue {
    amount: string;
}

export interface RechargeWalletOnlineBuilderItem {
    name: keyof RechargeWalletOnlineformValue;
    parent: string;
    type: string;
    label: boolean;
    placeholder: boolean;
    control: Control<RechargeWalletOnlineformValue>;
    Icon?: any;
    size?: number;
    keyboardType?: KeyboardTypeOptions;
}

export interface initialAirpayData {
    amount: number;
}

export interface AirpayInitialApiPayload {
    userId: string | null;
    data: initialAirpayData;
}
type RootStackParamList = {
    AirpayWebview: {
        paymentHtml: string;
    };
};

export type AirpayWebviewRouteProp = RouteProp<
    RootStackParamList,
    'AirpayWebview'
>;

export interface QuickAmount {
    id: string;
    amount?: number;
    title?: string;
    icon: React.FC<any>;
    size: number;
    isCustom?: boolean;
}

export type QuickWithdrawProps = {
    selectedAmount: string;
    QUICK_AMOUNTS: QuickAmount[];
    handleAmountSelect: (item: QuickAmount) => void;
};
