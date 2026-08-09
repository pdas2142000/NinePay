/*React Imports*/
import { useState } from 'react';

/*Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { ChangePasswordSchema } from '../schema/change-password.schema';

/**Types */
import {
    ChangePasswordFormProps,
    ChangePasswordFormValues,
} from '../model/changePassword.model';
import { useForcePasswordChangeQuery } from '../api/changePassword.query';
import { useToast } from '@store/toast/toast.selector';
import { useAuthOtp } from '@store/auth-otp/authOtp.selector';
import { handleApiError } from '../../../../utils/handleApiError';

/**
 * Validates a replacement password, submits it with the login session, and
 * opens OTP verification only after the password change succeeds.
 */
const useChangePasswordViewModel = ({
    isFourcedPassword,
}: ChangePasswordFormProps) => {
    const [otpModal, setOtpModal] = useState<boolean>(false); // otp modal state

    /**Context */
    const { showToast } = useToast();
    const { setAuthData, authData } = useAuthOtp();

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
        mutate(payload, {
            onSuccess: (res) => {
                setAuthData((prev) => ({
                    ...prev,
                    sessionId: res?.session || '',
                }));
                showToast('success', 'Password changed successfully.');
                setOtpModal(true);
            },
            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
                    'Password change failed. Please try again.',
                );
            },
        });
    };

    /**
     * Close otp modal
     */
    const onModalClose = () => {
        setOtpModal(false);
    };

    /** Values consumed by ChangePasswordForm and its OTP confirmation modal. */
    return {
        /** React Hook Form control used by the new-password fields. */
        control,
        /** Wraps onSubmit with password validation. */
        handleSubmit,
        /** Sends the new password with the saved authentication session. */
        onSubmit,
        /** Whether the OTP confirmation modal should be displayed. */
        otpModal,
        /** Lets the view control the OTP modal visibility. */
        setOtpModal,
        /** Closes the OTP modal after verification or cancellation. */
        onModalClose,
        /** Preserves the route flag that identifies forced password change. */
        isFourcedPassword,
        /** True while the password-change API request is running. */
        isPending,
    };
};

export default useChangePasswordViewModel;
