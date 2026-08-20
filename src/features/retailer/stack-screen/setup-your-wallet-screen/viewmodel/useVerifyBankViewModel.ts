/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { SetupYourWalletFormValue } from '../model/setupYourWallet.model';
import { SetupYourWalletSchema } from '../schema/setup-your-wallet.schema';
import { useVerifyBanks } from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';
import { handleApiError } from '@utils';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useAuthStore } from '@store/auth/auth.store';
import { useToast } from '@store/toast/toast.selector';

const VerifyBankSchema = SetupYourWalletSchema.pick([
    'bank_name',
    'bank_account_number',
    'ifsc_code',
]);

const useVerifyBankViewModel = (
    setShowWalletModal: React.Dispatch<React.SetStateAction<boolean>>,
) => {

    const bankAccount = useAuthStore((state) => state.formData.bank_account);
    const { control, handleSubmit } = useForm<SetupYourWalletFormValue>({
        resolver: yupResolver(VerifyBankSchema) as any,
        mode: 'onChange',
        defaultValues: {
            bank_name: bankAccount?.bank_name ?? '',
            bank_account_number: bankAccount?.beneficiaryAccountNumber ?? '',
            ifsc_code: bankAccount?.beneficiaryIfscCode ?? '',
        },
    });

    const { userId } = useAuth();
    const { showToast } = useToast();
    const setBankAccount = useAuthStore((state) => state.setBankAccount);
    const { mutate: VerifyBanksApi, isPending } = useVerifyBanks();

    const onSubmit = handleSubmit((data: SetupYourWalletFormValue) => {
        const payload = {
            ifscCode: data.ifsc_code,
            accountNumber: data.bank_account_number,
        };

        VerifyBanksApi(
            { payload, userId },
            {
                onSuccess: (res) => {
                    if (res.status.toUpperCase() !== 'SUCCESS') {
                        showToast(
                            'error',
                            res.message || 'Bank verification failed',
                        );
                        return;
                    }

                    setBankAccount({
                        ...res,
                        bank_name: data.bank_name,
                    });
                    showToast('success', 'Bank account verified successfully');
                    setShowWalletModal(false);
                },
                onError: (error) => {
                    handleApiError(
                        error,
                        showToast,
                        error?.message || 'Bank verification failed',
                    );
                },
            },
        );
    });

    return {
        control,
        onSubmit,
        isPending,
    };
};

export default useVerifyBankViewModel;