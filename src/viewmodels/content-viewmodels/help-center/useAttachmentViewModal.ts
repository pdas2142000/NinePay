/**React Imports */
import { useState } from 'react';

/** Liabary*/
import { useForm } from 'react-hook-form';

/**Services */
import { navigate } from '../../../navigation/navigationService';

/**Local Import */
import { useAddAttachments } from '../../../services/content/help-center/helpCenter.query';

/**Main Export */
const useAttachmentViewModal = (
    ticketId: string | null,
    ticketRef: string | null,
    validateIssueForm: () => Promise<boolean>,
    scrollToIssueForm: () => void,
) => {
    /**
     * States
     */
    const [showModal, setShowModal] = useState<boolean>(false);
    const [uploadedTypes, setUploadedTypes] = useState<string[]>([]);
    const [uploadingField, setUploadingField] = useState<string | null>(null);

    /**
     * APIs
     */
    const { control, handleSubmit, watch, setValue, setError, clearErrors } =
        useForm();
    const { mutate: addAttachments, isPending: addAttachmentsPending } =
        useAddAttachments();

    /**
     * Remove uploaded state
     */
    const removeUploadedState = (type: string) => {
        setUploadedTypes((prev) => prev.filter((item) => item !== type));

        clearErrors(type);
    };

    /**
     * On Submit Handler
     */
    const onSubmit = (type: string) =>
        handleSubmit((data: any) => {
            const selectedFile = data?.[type];
            if (!selectedFile || !ticketId) return;

            const formData = new FormData();

            formData.append('file', {
                uri:
                    selectedFile?.path ||
                    selectedFile?.uri ||
                    selectedFile?.fileUri,
                type: selectedFile?.mime || selectedFile?.type,
                name: selectedFile?.filename || selectedFile?.name,
            });
            addAttachments(
                {
                    data: formData,
                    id: ticketId,
                    type,
                },
                {
                    onSuccess: () => {
                        setUploadedTypes((prev) =>
                            prev.includes(type) ? prev : [...prev, type],
                        );

                        setValue(type, {
                            ...selectedFile,
                            uploaded: true,
                        });

                        clearErrors([type]);
                    },
                },
            );
        });

    /**
     * Upload Handler
     */
    const handleUpload = async (fieldName: string) => {
        try {
            setUploadingField(fieldName);

            await onSubmit(fieldName)(); // your upload function
        } finally {
            setUploadingField(null);
        }
    };

    /**
     * Validate Attachments
     * @returns
     */
    const validateAttachments = () => {
        const fields = ['image', 'video', 'audio'];
        let hasAtLeastOne = false;
        let isValid = true;
        fields.forEach((field) => {
            const value = watch(field);
            if (value) {
                hasAtLeastOne = true;

                if (!value.uploaded) {
                    setError(field as any, {
                        type: 'manual',
                        message: 'Please upload the selected file',
                    });

                    isValid = false;
                } else {
                    clearErrors(field as any);
                }
            } else {
                clearErrors(field as any);
            }
        });
        return hasAtLeastOne && isValid;
    };

    /**
     * On Next Handler
     */
    const onNext = async () => {
        // validate Issue Details form first
        const isIssueValid = await validateIssueForm?.();

        if (!isIssueValid) {
            scrollToIssueForm();
            return;
        }

        const valid = validateAttachments();

        if (valid) {
            setShowModal(false);

            navigate('ThankYouScreen', {
                title: 'Request Submitted',
                subtext: `Your request ID is ${ticketRef}. We’ll review it shortly. Need help? Visit the Help Center to raise a support ticket.`,
                isHome: true,
            });
        } else {
            setShowModal(true);
        }
    };

    /**
     * Not Attachment Added
     */
    const NotAttachmentAdded = () => {
        setShowModal(false);
        navigate('ThankYouScreen', {
            title: 'Request Submitted',
            subtext: `Your request ID is ${ticketRef}. We’ll review it shortly. Need help? Visit the Help Center to raise a support ticket.`,
            isHome: true,
        });
    };

    return {
        control,
        onSubmit: handleUpload,
        onNext,
        watch,
        setValue,
        clearErrors,
        showModal,
        setShowModal,
        addAttachmentsPending,
        uploadedTypes,
        removeUploadedState,
        NotAttachmentAdded,
        uploadingField,
    };
};

export default useAttachmentViewModal;
