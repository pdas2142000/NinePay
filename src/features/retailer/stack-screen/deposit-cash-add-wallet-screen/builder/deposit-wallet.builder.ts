/**Library */
import { Control } from 'react-hook-form';

/**Local Import */
import {
    DepositSlipBuilderItem,
    DepositSlipformValue,
    RechargeWalletBuilderItem,
    RechargeWalletformValue,
} from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';
import { DropdownItem } from '@features/retailer/stack-screen/help-center-screen/model/helpCenter.model';

/**Icons */
import UserIdIcon from '@svgs/user-id.svg';
import DateIcon from '@svgs/date.svg';
import ModeIcon from '@svgs/wallet/mode.svg';

export const RechargeWalletBuilder = (
    control: Control<RechargeWalletformValue>,
    depositMode: string,
): RechargeWalletBuilderItem[] => {
    return [
        {
            name: 'select_bank',
            parent: 'menual_add_money',
            type: 'dropdown',
            flag: 'show_info',
            label: true,
            placeholder: true,
            control: control,
            Icon: ModeIcon,
            size: 18,
            options: [],
        },
        {
            name: 'deposit_mode',
            parent: 'menual_add_money',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            Icon: ModeIcon,
            size: 18,
            options: mode,
        },
        {
            name: 'transaction_date',
            parent: 'menual_add_money',
            type: 'date',
            label: true,
            control: control,
            placeholder: true,
            Icon: DateIcon,
            size: 18,
            options: [],
            dateType: 'single',
        },
        {
            name: 'transaction_id',
            parent: 'menual_add_money',
            type: 'text',
            label: true,
            control: control,
            placeholder: true,
            Icon: UserIdIcon,
            size: 18,
            options: [],
            keyboardType: depositMode === 'CHEQUE' ? 'numeric' : 'default',
            length: depositMode === 'CHEQUE' ? 6 : 0,
        },
        {
            name: 'note',
            parent: 'menual_add_money',
            type: 'textarea',
            label: true,
            control: control,
            placeholder: true,
            options: [],
        },
    ];
};
export const AmountBuilder = (
    control: Control<RechargeWalletformValue>,
): RechargeWalletBuilderItem[] => {
    return [
        {
            name: 'amount',
            parent: 'menual_add_money',
            type: 'amount',
            label: true,
            control: control,
            placeholder: true,
            Icon: UserIdIcon,
            size: 18,
            options: [],
        },
    ];
};
export const DepositSlipBuilder = (
    control: Control<DepositSlipformValue>,
): DepositSlipBuilderItem[] => {
    return [
        {
            name: 'file',
            parent: 'menual_deposit_slip',
            type: 'file',
            label: true,
            control: control,
            placeholder: true,
        },
    ];
};

const mode: DropdownItem[] = [
    { id: 'UPI', value: 'UPI' },
    { id: 'RTGS', value: 'RTGS' },
    { id: 'NEFT', value: 'NEFT' },
    { id: 'CHEQUE', value: 'Cheque Deposit' },
    { id: 'CDM', value: 'CDM' },
];
