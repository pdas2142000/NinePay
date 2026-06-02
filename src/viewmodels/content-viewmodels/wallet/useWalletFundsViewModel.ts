import { useEffect, useRef, useState } from 'react';
import Animated, {
    useAnimatedScrollHandler,
    useSharedValue,
} from 'react-native-reanimated';
import { useRoute } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { formValue } from '../../../components/forms/core/form-builders/AddMoneyBuilder';
import { yupResolver } from '@hookform/resolvers/yup';
import { AddMoneySchema } from '../../../components/forms/core/form-schemas/addMoneySchema';
import BoltIcon from '@svgs/wallet/bolt.svg';
import RocketLunchIcon from '@svgs/wallet/rocket-lunch.svg';
import StarIcon from '@svgs/wallet/star.svg';
import CrownIcon from '@svgs/wallet/crown.svg';
import CoinIcon from '@svgs/wallet/wallet.svg';
import EditIcon from '@svgs/wallet/edit.svg';

type QuickAmount = {
    id: string;
    amount?: number;
    title?: string;
    icon: React.FC<any>;
    size: number;
    isCustom?: boolean;
};

export const QUICK_AMOUNTS: QuickAmount[] = [
    {
        id: '100',
        amount: 100,
        icon: BoltIcon,
        size: 14,
    },
    {
        id: '200',
        amount: 200,
        icon: RocketLunchIcon,
        size: 13,
    },
    {
        id: '500',
        amount: 500,
        icon: StarIcon,
        size: 14,
    },
    {
        id: '1000',
        amount: 1000,
        icon: CrownIcon,
        size: 16,
    },
    {
        id: '2000',
        amount: 2000,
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

const useWalletFundsViewModel = () => {
    const scrollRef = useRef<Animated.ScrollView>(null);
    const scrollY = useSharedValue(0);
    const route = useRoute<any>();
    const { headerName } = route?.params || {};

    const [selectedAmount, setSelectedAmount] = useState('custom');

    const { control, handleSubmit, watch, setValue } = useForm<formValue>({
        resolver: yupResolver(AddMoneySchema), // form validation
        mode: 'onChange', // form validation
    });

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    const onSubmit = handleSubmit((data) => {
        console.log(data);
    });

    const amount = watch('amount');
    console.log('amount', amount);

    useEffect(() => {
        const matchedAmount = QUICK_AMOUNTS.find(
            (item) => !item.isCustom && String(item.amount) === amount,
        );

        if (matchedAmount) {
            setSelectedAmount(matchedAmount.id);
        } else {
            setSelectedAmount('custom');
        }
    }, [amount]);

    const handleAmountSelect = (item: QuickAmount) => {
        setSelectedAmount(item.id);

        setValue('amount', item?.isCustom ? '' : String(item?.amount), {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        headerName,
        control,
        onSubmit,
        selectedAmount,
        handleAmountSelect,
        QUICK_AMOUNTS,
    };
};

export default useWalletFundsViewModel;
