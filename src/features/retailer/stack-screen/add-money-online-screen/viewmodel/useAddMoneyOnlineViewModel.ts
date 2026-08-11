/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useScrollHandler } from '@hooks';

/**Local Import */
import {
    MethordDataType,
    QuickAmount,
    RechargeWalletOnlineformValue,
} from '../model/addMoneyOnline.model';
import { OnlineAddMoneySchema } from '../schema/add-money-online.schema';
import { useAuth } from '@store/auth-session/authSession.selector';
import {
    useAirpayInitial,
    useUrbanrupeeInitial,
} from '../api/addMoneyOnline.query';
import { navigate } from '@navigation/navigationService';
import { useState } from 'react';
import { useToast } from '@store/toast/toast.selector';
import { handleApiError } from '@utils';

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

const MethordData: MethordDataType[] = [
    {
        id: 'AIRPAY',
        url: require('@assets/images/use.png'),
        title: 'Airpay',
        subtitle: 'Add with Airpay',
    },
    {
        id: 'URBANRUPEE',
        url: require('@assets/images/use.png'),
        title: 'Urbanrupee',
        subtitle: 'Add with Urbanrupee',
    },
];

const useAddMoneyOnlineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const { showToast } = useToast();

    const [methordModel, setMethordModel] = useState<boolean>(false);
    const [selectItem, setSelectItem] = useState<MethordDataType>(
        MethordData[0],
    );

    const { control, handleSubmit, watch, setValue } =
        useForm<RechargeWalletOnlineformValue>({
            resolver: yupResolver(OnlineAddMoneySchema), // form validation
            mode: 'onChange', // form validation
            defaultValues: {
                amount: '10',
            },
        });

    const amount = watch('amount');

    const { isFetching: isAirpayPending, refetch: fetchAirpayInitial } =
        useAirpayInitial(userId ?? '', Number(amount));
    const { isPending: isUrbanrupeePending, mutate: initiateUrbanrupee } =
        useUrbanrupeeInitial(userId ?? '');

    const handleAmountSelect = (item: QuickAmount) => {
        setValue('amount', String(item.amount), {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const onPayAirpay = handleSubmit(async () => {
        const { data } = await fetchAirpayInitial();

        if (data) {
            navigate('GatewayWebview', {
                paymentHtml: data,
            });
        }
    });

    const onPayUrbanrupee = handleSubmit(() => {
        if (!userId) return;

        initiateUrbanrupee(
            { amount: Number(amount) },
            {
                onSuccess: (data) => {
                    if (data.checkoutUrl) {
                        navigate('GatewayWebview', {
                            checkoutUrl: data.checkoutUrl,
                            orderId: data.orderId,
                        });
                    }
                },
                onError: (error) => {
                    handleApiError(
                        error,
                        showToast,
                        'Unable to initiate payment. Please try again.',
                    );
                },
            },
        );
    });

    const openModel = () => {
        setMethordModel(true);
    };

    return {
        control,
        onPayment: selectItem?.id === 'AIRPAY' ? onPayAirpay : onPayUrbanrupee,
        scrollY,
        onScroll,
        scrollRef,
        QUICK_AMOUNTS,
        handleAmountSelect,
        amount,
        isPaymentInitialPending: isAirpayPending || isUrbanrupeePending,

        //model
        MethordData,
        openModel,
        methordModel,
        setMethordModel,
        selectItem,
        setSelectItem,
    };
};

export default useAddMoneyOnlineViewModel;
