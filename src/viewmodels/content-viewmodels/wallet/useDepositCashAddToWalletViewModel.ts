import { useForm } from 'react-hook-form';
import useScrollHandler from '../../../hooks/useScrollHandler';
import { yupResolver } from '@hookform/resolvers/yup';
import {
    DepositSlipSchema,
    RechargeWalletSchema,
} from '../../../components/forms/core/form-schemas/rechargeWalletSchema';
import {
    DepositSlipformValue,
    RechargeWalletformValue,
} from '../../../components/forms/core/form-builders/rechargeWalletBuilder';
import { useState } from 'react';

const useDepositCashAddToWalletViewModel = () => {
    const [showModal, setShowModal] = useState<boolean>(false);

    const { scrollY, onScroll, scrollRef } = useScrollHandler();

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
        console.log('object', data);
        setShowModal(true);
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
    };
};

export default useDepositCashAddToWalletViewModel;
