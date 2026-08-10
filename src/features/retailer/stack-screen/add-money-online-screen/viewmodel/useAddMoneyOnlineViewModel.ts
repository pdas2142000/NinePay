/**React Imports */
import { useEffect, useState } from 'react';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useScrollHandler } from '@hooks';

/**Local Import */
import {
    QuickAmount,
    RechargeWalletOnlineformValue,
} from '../model/addMoneyOnline.model';
import { OnlineAddMoneySchema } from '../schema/add-money-online.schema';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useAirpayInitial } from '../api/addMoneyOnline.query';
import { navigate } from '@navigation/navigationService';

/**Icons */
import BoltIcon from '@svgs/wallet/bolt.svg';
import EditIcon from '@svgs/wallet/edit.svg';
import StarIcon from '@svgs/wallet/star.svg';
import CrownIcon from '@svgs/wallet/crown.svg';
import CoinIcon from '@svgs/wallet/wallet.svg';
import RocketLaunchIcon from '@svgs/wallet/rocket-launch.svg';

export const QUICK_AMOUNTS: QuickAmount[] = [
    {
        id: '100',
        amount: 2,
        icon: BoltIcon,
        size: 14,
    },
    {
        id: '200',
        amount: 4,
        icon: RocketLaunchIcon,
        size: 13,
    },
    {
        id: '500',
        amount: 6,
        icon: StarIcon,
        size: 14,
    },
    {
        id: '1000',
        amount: 8,
        icon: CrownIcon,
        size: 16,
    },
    {
        id: '2000',
        amount: 10,
        icon: CoinIcon,
        size: 13,
    },
    {
        id: 'custom',
        title: 'Custom',
        icon: EditIcon,
        isCustom: true,
        size: 13,
    },
];

const useAddMoneyOnlineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();

    const [selectedAmount, setSelectedAmount] = useState('custom');

    const { control, handleSubmit, watch, setValue } =
        useForm<RechargeWalletOnlineformValue>({
            resolver: yupResolver(OnlineAddMoneySchema), // form validation
            mode: 'onChange', // form validation
            defaultValues: {
                amount: '10',
            },
        });

    const amount = watch('amount');

    const { isFetching: isAirpayInitialPending, refetch: fetchAirpayInitial } =
        useAirpayInitial(userId ?? '', Number(amount));

    useEffect(() => {
        const matchedAmount = QUICK_AMOUNTS.find(
            (item) => !item.isCustom && String(item.amount) === amount,
        );

        setSelectedAmount(matchedAmount?.id ?? 'custom');
    }, [amount]);

    const handleAmountSelect = (item: QuickAmount) => {
        setSelectedAmount(item.id);

        setValue('amount', item?.isCustom ? '' : String(item?.amount), {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const onSubmit = handleSubmit(async () => {
        const { data } = await fetchAirpayInitial();

        if (data) {
            navigate('GatewayWebview', {
                paymentHtml: data,
            });
        }
    });

    return {
        control,
        onSubmit,
        scrollY,
        onScroll,
        scrollRef,
        QUICK_AMOUNTS,
        selectedAmount,
        handleAmountSelect,
        amount,
        isAirpayInitialPending,
    };
};

export default useAddMoneyOnlineViewModel;
