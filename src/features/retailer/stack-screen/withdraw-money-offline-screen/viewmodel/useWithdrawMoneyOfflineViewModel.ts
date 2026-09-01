/**Hooks */
import { useScrollHandler } from '@hooks';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Imports */
import { QUICK_AMOUNTS } from '../helper/withdrawMoneyOffline.helper';
import {
    WithdrawMoneyOfflineFormValue,
    WithdrawQuickAmount,
} from '../model/withdrawMoneyOffline.model';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';
import { useUserBankAccountsQuery } from '@features/retailer/shared/api/retailerShared.query';
import { WithdrawMoneyOfflineSchema } from '../schema/withdrawMoneyOffline.schema';
import { useWithdrawMoneyOfflineMutation } from '../api/withdrawMoneyOffline.query';

const useWithdrawMoneyOfflineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();
    const { showToast } = useToast();
    const { mutate: withdrawMoney, isPending: isWithdrawPending } =
        useWithdrawMoneyOfflineMutation();

    const { data: bankResponse, isLoading: isBankListLoading } =
        useUserBankAccountsQuery(userId);

    const { control, setValue, handleSubmit } =
        useForm<WithdrawMoneyOfflineFormValue>({
            mode: 'onChange',
            resolver: yupResolver(WithdrawMoneyOfflineSchema),
            defaultValues: {
                amount: '',
                bankDetailsId: '',
                note: '',
            },
        });

    const bankOptions =
        bankResponse?.banks.map((bank) => ({
            id: bank.bankDetailsId,
            value: bank.bankName,
        })) ?? [];

    const handleAmountSelect = (item: WithdrawQuickAmount) => {
        setValue('amount', String(item.amount), {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const onSubmit = handleSubmit((data) => {
        if (!userId) {
            showToast('error', 'User information is unavailable');
            return;
        }

        withdrawMoney(
            {
                userId,
                payload: {
                    amount: Number(data.amount),
                    bankDetailsId: data.bankDetailsId,
                    remarks: data.note,
                },
            },
            {
                onSuccess: () => {
                    showToast(
                        'success',
                        'Withdrawal request submitted successfully',
                    );
                },
                onError: (error) => {
                    showToast(
                        'error',
                        error?.message ??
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
        QUICK_AMOUNTS,
        handleAmountSelect,
        bankOptions,
        isBankListLoading,
        onSubmit,
        isWithdrawPending,
    };
};

export default useWithdrawMoneyOfflineViewModel;
