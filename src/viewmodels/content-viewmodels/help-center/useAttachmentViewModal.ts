import { useForm } from 'react-hook-form';
import { navigate } from '../../../navigation/navigationService';
import { useState } from 'react';

const useAttachmentViewModal = () => {
    const [showModal, setShowModal] = useState<boolean>(false);

    const { control, handleSubmit, watch, setValue, setError, clearErrors } =
        useForm();

    const onSubmit = handleSubmit(() => {
        console.log('data');
        clearErrors(['photo', 'video', 'audio']);
    });

    const validateAttachments = () => {
        const fields = ['photo', 'video', 'audio'];

        let isValid = true;

        fields.forEach((field) => {
            const value = watch(field);

            if (value && !value?.uploaded) {
                setError(field as any, {
                    type: 'manual',
                    message: 'Please upload the selected file',
                });

                isValid = false;
            } else {
                clearErrors(field as any);
            }
        });

        return isValid;
    };

    const onNext = () => {
        const valid = validateAttachments();

        if (valid) {
            setShowModal(false);
            navigate('ThankYouScreen', {
                title: 'Request Submitted',
                subtext:
                    'Your request ID is 1234567890. We’ll review it shortly. Need help? Visit the Help Center to raise a support ticket.',
                isHome: true,
            });
        }
    };
    return {
        control,
        onSubmit,
        onNext,
        watch,
        setValue,
        clearErrors,
        showModal,
        setShowModal,
    };
};

export default useAttachmentViewModal;
