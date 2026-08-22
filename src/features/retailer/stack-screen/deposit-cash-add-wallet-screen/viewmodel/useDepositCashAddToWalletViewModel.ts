/**React Imports */
import { useState } from 'react';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { DepositSlipSchema } from '../schema/deposit-slip.schema';
import {
    useDepositMoneyDetailsMutation,
    useDepositRecipt,
    useGetAllOwnerBank,
} from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';
import { navigate } from '@navigation/navigationService';
import {
    DepositMoneyPayload,
    DepositSlipformValue,
    PaymentMode,
    RechargeWalletformValue,
} from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';
import { trackRequestKeys } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.key';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useInvalidateQueries, useScrollHandler } from '@hooks';

const useDepositCashAddToWalletViewModel = () => {
    const [showModal, setShowModal] = useState<boolean>(false);
    const [walletRechargeId, setWalletRechargeId] = useState<string | null>('');

    const { userId } = useAuth();
    const { showToast } = useToast();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /**
     * services
     */
    const { mutate, isPending, reset } = useDepositMoneyDetailsMutation();
    const { mutate: DepositRecieptMutate, isPending: DepositRecieptPending } =
        useDepositRecipt();
    const { data: AllOwnerBank } = useGetAllOwnerBank();
    const { invalidate } = useInvalidateQueries();

    /**
     * form control and validation using react-hook-form and yup
     * Recharge Wallet details
     */
    const { control, handleSubmit, watch } = useForm<RechargeWalletformValue>({
        mode: 'onChange',
    });

    const depositMode = watch('deposit_mode');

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
        reset();
        const payload: DepositMoneyPayload = {
            amount: Number(data.amount),
            paymentMode: data.deposit_mode as PaymentMode,
            transactionId: data.transaction_id,
            remarks: data.note,
            paymentDate: data?.transaction_date?.date ?? '',
            companyBankAccountId: data?.select_bank,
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
                    showToast('error', err?.message ?? 'Something went wrong');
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
                    reset();
                    showToast('success', 'Deposit Slip uploaded successfully');
                    invalidate(trackRequestKeys.rechargeList(userId ?? ''));
                    setTimeout(() => {
                        navigate('ThankYouScreen', {
                            title: 'Request Submitted',
                            subtext: `Thanks! We have received your add money request. Your reference ID is "${res?.customeRequestId}".Please keep this for future reference.`,
                            buttonName: 'Track Status',
                            onNavigate: () =>
                                navigate('TrackDetailsScreen', {
                                    id: res?.rechargeRequestId,
                                    type: 'RECHARGE',
                                    headerType: 'manual',
                                    backToProfile: true,
                                }),
                        });
                        setShowModal(false);
                    }, 1000);
                },
                onError: (err) => {
                    showToast(
                        'error',
                        err?.message ??
                            'Something went wrong. Please try again',
                    );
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
        depositMode,
        AllOwnerBank,
    };
};

export default useDepositCashAddToWalletViewModel;
