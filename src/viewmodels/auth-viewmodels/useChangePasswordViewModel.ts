/*React Imports*/
import { useState } from 'react';

/*Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { ChangePasswordSchema } from '@formsCore/form-schemas/changePasswordSchema';

/**Types */
import {
    ChangePasswordFormProps,
    ChangePasswordFormValues,
} from '@models/auth-models/changePassword.model';
import { useForcePasswordChangeQuery } from '@services/auth/auth.query';
import { useToast } from '@context/toast-context/ToastContext';
import { useAuthOtpContext } from '@context/auth-otp-context/AuthOtpContext';

/**Main Export */
const useChangePasswordViewModel = ({
    isFourcedPassword,
}: ChangePasswordFormProps) => {
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state

    /**Context */
    const { showToast } = useToast();
    const { setAuthData, authData } = useAuthOtpContext();

    /**Services */
    const { mutate, isPending } = useForcePasswordChangeQuery();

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
        const payload = {
            session: authData?.sessionId || '',
            newPassword: data.password,
            username: authData?.username || '',
        };
        console.log('object', payload);
        // mutate(payload, {
        //     onSuccess: () => {
        //         setAuthData((prev) => ({
        //             ...prev,
        //             sessionId: session || '',
        //         }));
        //         showToast('success', 'Password changed successfully.');
        //         setOtpModal(true);
        //     },
        //     onError: (error) => {
        //         console.log('Change Password Error:', error);
        //     },
        // });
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
        isFourcedPassword,
        isPending,
    };
};

export default useChangePasswordViewModel;
