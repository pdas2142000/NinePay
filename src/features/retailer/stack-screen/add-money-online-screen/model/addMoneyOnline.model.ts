/**React Imports */
import { KeyboardTypeOptions } from 'react-native';

/**Library */
import { Control } from 'react-hook-form';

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

export interface UrbanrupeeInitialPayload {
    amount: number;
}

export interface UrbanrupeeInitialResponse {
    topupId: string;
    orderId: string;
    pgType: string;
    amount: number;
    status: string;
    message: string;
    transactionPaymentStatus: string;
    checkoutUrl: string;
    sessionTtlMinutes: number;
}
export interface QuickAmount {
    id: string;
    amount: number;
}

export type QuickWithdrawProps = {
    QUICK_AMOUNTS: QuickAmount[];
    handleAmountSelect: (item: QuickAmount) => void;
};

export interface MethordDataType {
    id: string;
    title: string;
    url: string;
    subtitle: string;
}
