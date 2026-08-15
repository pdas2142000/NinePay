/**React Imports */
import { useState } from 'react';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import {
    MethordDataType,
    QuickAmount,
    RechargeWalletOnlineformValue,
} from '../model/addMoneyOnline.model';
import { OnlineAddMoneySchema } from '../schema/add-money-online.schema';
import {
    useAirpayInitial,
    useUrbanrupeeInitial,
} from '../api/addMoneyOnline.query';
import { navigate } from '@navigation/navigationService';
import { handleApiError } from '@utils';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useScrollHandler } from '@hooks';

export const QUICK_AMOUNTS: QuickAmount[] = [
    {
        id: '100',
        amount: 100,
    },
    {
        id: '500',
        amount: 500,
    },
    {
        id: '1000',
        amount: 1000,
    },
    {
        id: '2000',
        amount: 2000,
    },
];

const MethordData: MethordDataType[] = [
    {
        id: 'URBANRUPEE',
        url: require('@assets/images/use.png'),
        title: 'Urbanrupee',
        subtitle: 'Add with Urbanrupee',
    },
    {
        id: 'AIRPAY',
        url: require('@assets/images/use.png'),
        title: 'Airpay',
        subtitle: 'Add with Airpay',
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
                amount: '100',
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
