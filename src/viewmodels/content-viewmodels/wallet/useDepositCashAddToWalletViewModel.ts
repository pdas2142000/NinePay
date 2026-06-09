/** React Imports */
import { useState } from 'react';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import useScrollHandler from '../../../hooks/useScrollHandler';
import {
    DepositSlipSchema,
    RechargeWalletSchema,
} from '../../../components/forms/core/form-schemas/rechargeWalletSchema';
import {
    DepositSlipformValue,
    RechargeWalletformValue,
} from '../../../components/forms/core/form-builders/rechargeWalletBuilder';
import {
    useDepositMoneyDetailsMutation,
    useDepositRecipt,
} from '../../../services/content/wallet/wallet.query';
import { useAuth } from '../../../context/auth-context/AuthContext';
import {
    DepositMoneyPayload,
    PaymentMode,
} from '../../../models/content-models/wallet/wallet.model';
import { useToast } from '../../../context/toast-context/ToastContext';
import { handleApiError } from '../../../utils/handleApiError';
import { navigate } from '../../../navigation/navigationService';

/**Main Export */
const useDepositCashAddToWalletViewModel = () => {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [walletRechargeId, setWalletRechargeId] = useState<string | null>('');

    const { userId } = useAuth();
    const { showToast } = useToast();

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { mutate, isPending, reset } = useDepositMoneyDetailsMutation();
    const { mutate: DepositRecieptMutate, isPending: DepositRecieptPending } =
        useDepositRecipt();

    /**
     * form control and validation using react-hook-form and yup
     * Recharge Wallet details
     */
    const { control, handleSubmit } = useForm<RechargeWalletformValue>({
        mode: 'onChange',
        resolver: yupResolver(RechargeWalletSchema) as any,
    });

    /**
     * form control and validation using react-hook-form and yup
     * Deposit Slip image
     */
    const {
        control: slipControl,
        handleSubmit: slipHandleSubmit,
        reset: slipReset,
    } = useForm<DepositSlipformValue>({
        mode: 'onChange',
        resolver: yupResolver(DepositSlipSchema) as any,
    });

    /**
     * Handle form submit for details form
     */
    const onSubmit = handleSubmit((data) => {
        if (!userId) {
            return;
        }
        slipReset();
        const payload: DepositMoneyPayload = {
            amount: Number(data.amount),
            paymentMode: data.deposit_mode as PaymentMode,
            transactionId: data.transaction_id,
            remarks: data.note,
            paymentDate: data?.transaction_date?.date ?? '',
        };

        mutate(
            { data: payload, userId },
            {
                onSuccess: (res) => {
                    setWalletRechargeId(res?.walletRechargeId);
                    setShowModal(true);
                    showToast('success', 'Details submitted successfully');
                },
                onError: (err) => {
                    handleApiError(err, showToast, err?.message);
                },
            },
        );
    });

    /**
     * Handle form submit for deposit slip
     */
    const onSlipSubmit = slipHandleSubmit((data: any) => {
        const file = data?.file;

        if (!file) {
            return;
        }
        const formData = new FormData();

        formData.append('files', {
            uri: file.path,
            type: file.mime,
            name: file.filename,
        } as any);

        DepositRecieptMutate(
            {
                data: formData,
                requestId: walletRechargeId,
                docType: 'RECHARGE_RECEIPT',
            },
            {
                onSuccess: (res) => {
                    showToast('success', 'Deposit Slip uploaded successfully');
                    reset();
                    setTimeout(() => {
                        navigate('ThankYouScreen', {
                            title: 'Request Submitted',
                            subtext: `Thanks! We’ve received your add money request. Your reference ID is "${res?.rechargeRequestId}".Please keep this for future reference.`,
                            screenName: 'WalletScreen',
                        });
                        setShowModal(false);
                    }, 1000);
                },
                onError: (err) => {
                    handleApiError(err, showToast, err?.message);
                },
            },
        );
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
        control,
        onSubmit,
        showModal,
        setShowModal,
        onSlipSubmit,
        slipControl,
        isPending,
        DepositRecieptPending,
    };
};

export default useDepositCashAddToWalletViewModel;
