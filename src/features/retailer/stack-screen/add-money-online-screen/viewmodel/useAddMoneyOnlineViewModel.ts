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

export const QUICK_AMOUNTS: QuickAmount[] = [
    {
        id: '200',
        amount: 4,
    },
    {
        id: '500',
        amount: 6,
    },
    {
        id: '1000',
        amount: 8,
    },
    {
        id: '2000',
        amount: 10,
    },
];

const useAddMoneyOnlineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();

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

    const handleAmountSelect = (item: QuickAmount) => {
        setValue('amount', String(item.amount), {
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
        handleAmountSelect,
        amount,
        isAirpayInitialPending,
    };
};

export default useAddMoneyOnlineViewModel;
