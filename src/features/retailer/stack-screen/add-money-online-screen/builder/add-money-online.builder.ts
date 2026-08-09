import UserIdIcon from '@svgs/user-id.svg';
import { Control } from 'react-hook-form';
import {
    RechargeWalletOnlineBuilderItem,
    RechargeWalletOnlineformValue,
} from '../model/addMoneyOnline.model';

export const OnlineAmountBuilder = (
    control: Control<RechargeWalletOnlineformValue>,
): RechargeWalletOnlineBuilderItem[] => {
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
        },
    ];
};
