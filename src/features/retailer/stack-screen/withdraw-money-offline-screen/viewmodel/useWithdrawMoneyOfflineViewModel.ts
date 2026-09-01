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
import { useUserBankAccountsQuery } from '@features/retailer/shared/api/retailerShared.query';
import { WithdrawMoneyOfflineSchema } from '../schema/withdrawMoneyOffline.schema';

const useWithdrawMoneyOfflineViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { userId } = useAuth();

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
        console.log(data);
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
    };
};

export default useWithdrawMoneyOfflineViewModel;
