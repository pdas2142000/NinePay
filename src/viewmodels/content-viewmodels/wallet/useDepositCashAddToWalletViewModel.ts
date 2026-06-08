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
// import { useDepositMoneyDetailsMutation } from '../../../services/content/wallet/wallet.query';
// import { useAuth } from '../../../context/auth-context/AuthContext';
// import {
//     DepositMoneyPayload,
//     PaymentMode,
// } from '../../../models/content-models/wallet/wallet.model';
// import { useToast } from '../../../context/toast-context/ToastContext';
// import { handleApiError } from '../../../utils/handleApiError';

/**Main Export */
const useDepositCashAddToWalletViewModel = () => {
    const [showModal, setShowModal] = useState<boolean>(false);

    // const { userId, user } = useAuth();
    // const { showToast } = useToast();

    // console.log('object', user);

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    // const { mutate, isPending } = useDepositMoneyDetailsMutation();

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
    const { control: slipControl, handleSubmit: slipHandleSubmit } =
        useForm<DepositSlipformValue>({
            mode: 'onChange',
            resolver: yupResolver(DepositSlipSchema) as any,
        });

    /**
     * Handle form submit for details form
     */
    const onSubmit = handleSubmit((data) => {
        setShowModal(true);
        console.log('object', data);
        // if (!userId) {
        //     return;
        // }
        // const payload: DepositMoneyPayload = {
        //     amount: Number(data.amount),
        //     paymentMode: data.deposit_mode as PaymentMode,
        //     transactionId: data.transaction_id,
        //     remarks: data.note || '',
        //     paymentDate: data?.transaction_date?.date ?? '',
        // };

        // mutate(
        //     { data: payload, userId },
        //     {
        //         onSuccess: (res) => {
        //             console.log('response', res);
        //             setShowModal(true);
        //             showToast('success', 'Details submitted successfully');
        //         },
        //         onError: (err) => {
        //             handleApiError(err, showToast);
        //         },
        //     },
        // );
    });

    /**
     * Handle form submit for deposit slip
     */
    const onSlipSubmit = slipHandleSubmit((data) => {
        console.log('object', data);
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
        isPending: false,
    };
};

export default useDepositCashAddToWalletViewModel;
