import { useForm } from 'react-hook-form';
import { SetupYourWalletFormValue } from '../../models/content-models/setupYourWallet';
import { yupResolver } from '@hookform/resolvers/yup';
import { SetupYourWalletSchema } from '../../components/forms/core/form-schemas/setupYourWalletSchema';

const useSetupYourWallet = () => {
    const { control, handleSubmit } = useForm<SetupYourWalletFormValue>({
        resolver: yupResolver(SetupYourWalletSchema), // form validation
        mode: 'onChange', // form validation
    });

    const onSubmit = (data: SetupYourWalletFormValue) => {
        console.log(data);
    };

    return { control, handleSubmit, onSubmit };
};
export default useSetupYourWallet;
