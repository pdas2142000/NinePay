import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useScrollHandler } from '@hooks';
import { useToast } from '@store/toast/toast.selector';
import { useProfileChangePasswordQuery } from '../api/profileChangePassword.query';
import { ProfileChangePasswordSchema } from '../schema/profileChangePassword.schema';
import { ProfileChangePasswordFormValues } from '../model/profileChangePassword.model';

const useProfileChangePasswordViewModel = () => {
    const scroll = useScrollHandler();
    const { showToast } = useToast();
    const { mutate, isPending } = useProfileChangePasswordQuery();
    const { control, handleSubmit, reset } =
        useForm<ProfileChangePasswordFormValues>({
            resolver: yupResolver(ProfileChangePasswordSchema),
            mode: 'onChange',
            defaultValues: {
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            },
        });

    const onSubmit = (data: ProfileChangePasswordFormValues) => {
        mutate(data, {
            onSuccess: (response) => {
                if (!response.success) {
                    showToast(
                        'error',
                        response.message ||
                            'Password change failed. Please try again.',
                    );
                    return;
                }

                reset();
                showToast(
                    'success',
                    response.message || 'Password changed successfully.',
                );
            },
            onError: (error) => {
                const message = (error as { message?: string })?.message;
                showToast(
                    'error',
                    message || 'Password change failed. Please try again.',
                );
            },
        });
    };

    return {
        ...scroll,
        control,
        handleSubmit,
        onSubmit,
        isPending,
    };
};

export default useProfileChangePasswordViewModel;
