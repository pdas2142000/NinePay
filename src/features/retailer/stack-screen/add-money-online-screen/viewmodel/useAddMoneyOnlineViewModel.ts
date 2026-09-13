/**React Imports */
/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import {
    QuickAmount,
    RechargeWalletOnlineformValue,
} from '../model/addMoneyOnline.model';
import { OnlineAddMoneySchema } from '../schema/add-money-online.schema';
import {
    useAirpayInitial,
    useUrbanrupeeInitial,
} from '../api/addMoneyOnline.query';
import { MethordData, QUICK_AMOUNTS } from '../helper/addMoneyOnline.helper';
import { navigate } from '@navigation/navigationService';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useScrollHandler } from '@hooks';
import { isUat } from '@core/theme';

const useAddMoneyOnlineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const { showToast } = useToast();

    /* Payment Method selection is temporarily disabled.
    const [methordModel, setMethordModel] = useState<boolean>(false);
    const [selectItem, setSelectItem] = useState<MethordDataType>(
        MethordData[0],
    );
    */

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
        const { data, error } = await fetchAirpayInitial();

        if (data) {
            navigate('GatewayWebview', {
                paymentHtml: data,
            });
            return;
        }

        showToast(
            'error',
            error?.message ?? 'Something went wrong. Please try again',
        );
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
                onError: (error: any) => {
                    showToast(
                        'error',
                        error?.fields?.amount ??
                            error?.message ??
                            error?.error ??
                            'Something went wrong. Please try again',
                    );
                },
            },
        );
    });

    /* Payment Method modal is temporarily disabled.
    const openModel = () => {
        setMethordModel(true);
    };
    */

    return {
        control,
        onPayment: isUat ? onPayAirpay : onPayUrbanrupee,
        scrollY,
        onScroll,
        scrollRef,
        QUICK_AMOUNTS,
        MethordData,
        handleAmountSelect,
        amount,
        isPaymentInitialPending: isAirpayPending || isUrbanrupeePending,

        /* Payment Method model values are temporarily disabled.
        MethordData,
        openModel,
        methordModel,
        setMethordModel,
        selectItem,
        setSelectItem,
        */
    };
};

export default useAddMoneyOnlineViewModel;
