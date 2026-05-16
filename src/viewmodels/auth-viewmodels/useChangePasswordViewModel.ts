/*React Imports*/
import { useState } from 'react';

/*Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { ChangePasswordSchema } from '../../components/forms/core/form-schemas/changePasswordSchema';

/**Types */
import {
    ChangePasswordFormProps,
    ChangePasswordFormValues,
} from '../../models/auth-models/changePassword.model';

/**Main Export */
const useChangePasswordViewModel = ({
    phoneNumber,
    isFourcedPassword,
}: ChangePasswordFormProps) => {
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state

    /**
     * Form hook
     */
    const { control, handleSubmit } = useForm<ChangePasswordFormValues>({
        resolver: yupResolver(ChangePasswordSchema),
        mode: 'onChange',
    });

    /**
     * Handle form submit
     * @param data
     */
    const onSubmit = (data: ChangePasswordFormValues) => {
        console.log('object', data);
        setOtpModal(true);
    };

    /**
     * Close otp modal
     */
    const onModalClose = () => {
        setOtpModal(false);
    };

    return {
        control,
        handleSubmit,
        onSubmit,
        otpModal,
        setOtpModal,
        onModalClose,
        phoneNumber,
        isFourcedPassword,
    };
};

export default useChangePasswordViewModel;
