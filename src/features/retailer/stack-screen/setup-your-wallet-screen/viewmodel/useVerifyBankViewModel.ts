import { useForm } from 'react-hook-form';
import { SetupYourWalletFormValue } from '../model/setupYourWallet.model';
import { useVerifyBanks } from '@features/retailer/tab-screen/wallet-screen/api/wallet.query';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useAuthStore } from '@store/auth/auth.store';

const useVerifyBankViewModel = (
    setShowWalletModal: React.Dispatch<React.SetStateAction<boolean>>,
) => {
    const { control, handleSubmit } = useForm<SetupYourWalletFormValue>({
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
