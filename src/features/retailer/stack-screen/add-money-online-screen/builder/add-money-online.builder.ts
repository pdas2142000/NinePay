/**Library */
import { Control } from 'react-hook-form';

/**Local Import */
import {
    RechargeWalletOnlineBuilderItem,
    RechargeWalletOnlineformValue,
} from '../model/addMoneyOnline.model';

/**Icons */
import UserIdIcon from '@svgs/user-id.svg';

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
