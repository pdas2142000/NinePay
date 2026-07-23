import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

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
