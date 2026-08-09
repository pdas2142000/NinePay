import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { SetupYourWalletFormValue } from '../model/setupYourWallet.model';
import { SetupYourWalletSchema } from '../schema/setup-your-wallet.schema';
import { useVerifyBanks } from '@features/retailer/tab-screen/wallet-screen/api/wallet-actions.query';
import { useAuth } from '@store/auth-session/authSession.selector';

const VerifyBankSchema = SetupYourWalletSchema.pick([
    'bank_name',
    'bank_account_number',
    'ifsc_code',
]);

const useVerifyBankViewModel = (
    setShowWalletModal: React.Dispatch<React.SetStateAction<boolean>>,
) => {
    const { control, handleSubmit } = useForm<SetupYourWalletFormValue>({
        // This modal collects only these three values, so validating the full
        // wallet form would incorrectly fail on fields not shown here.
        resolver: yupResolver(VerifyBankSchema) as any,
        mode: 'onChange',
    });

    const { userId } = useAuth();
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
                    console.log('Verified bank details:', res);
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
