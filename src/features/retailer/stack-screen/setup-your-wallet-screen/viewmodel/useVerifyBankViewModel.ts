/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { SetupYourWalletFormValue } from '../model/setupYourWallet.model';
import { SetupYourWalletSchema } from '../schema/setup-your-wallet.schema';
import { useVerifyBanks } from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useAuthStore } from '@store/auth/auth.store';

const VerifyBankSchema = SetupYourWalletSchema.pick([
    'bank_name',
    'bank_account_number',
    'ifsc_code',
]);

const useVerifyBankViewModel = (
    setShowWalletModal: React.Dispatch<React.SetStateAction<boolean>>,
) => {
    const { control, handleSubmit } = useForm<SetupYourWalletFormValue>({
        resolver: yupResolver(VerifyBankSchema) as any,
        mode: 'onChange',
    });

    const { userId } = useAuth();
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
                    if (res.status.toUpperCase() === 'SUCCESS') {
                        setBankAccount({
                            ...res,
                            bank_name: data.bank_name,
                        });
                    }

                    setTimeout(() => {
                        setShowWalletModal(false);
                    }, 1000);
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
