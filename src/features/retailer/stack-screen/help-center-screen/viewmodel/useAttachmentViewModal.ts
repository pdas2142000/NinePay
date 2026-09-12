/**React Imports */
import { useState } from 'react';

/**Library */
import { useForm } from 'react-hook-form';

/**Local Import */
import { navigate, replace } from '@navigation/navigationService';
import {
    useAddAttachments,
    useCompleteSupportTicket,
} from '../api/helpCenter.query';
import { trackRequestKeys } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.key';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useInvalidateQueries } from '@hooks';

const useAttachmentViewModal = (
    ticketId: string | null,
    ticketRef: string | null,
    validateIssueForm: () => Promise<boolean>,
    scrollToIssueForm: () => void,
    draftId?: string | null,
) => {
    /**
     * States
     */
    const [showModal, setShowModal] = useState<boolean>(false);
    const [uploadedTypes, setUploadedTypes] = useState<string[]>([]);
    const [uploadProgress, setUploadProgress] = useState<
        Record<string, number>
    >({});

    const { userId } = useAuth();
    const { showToast } = useToast();

    /**
     * APIs
     */
    const { control, handleSubmit, watch, setValue, setError, clearErrors } =
        useForm();
    const { mutate: addAttachments, isPending: addAttachmentsPending } =
        useAddAttachments();
    const {
        mutate: completeSupportTicket,
        isPending: completeSupportTicketPending,
    } = useCompleteSupportTicket();

    const { invalidate } = useInvalidateQueries();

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
            if (!selectedFile) return;
            if (!ticketId) {
                showToast(
                    'info',
                    'Please wait for the draft to load or save your issue details before uploading.',
                );
                return;
            }

            const formData = new FormData();

            formData.append('file', {
                uri:
                    selectedFile?.path ||
                    selectedFile?.uri ||
                    selectedFile?.fileUri,
                type: selectedFile?.mime || selectedFile?.type,
                name: selectedFile?.filename || selectedFile?.name,
            });

            setUploadProgress((prev) => ({
                ...prev,
                [type]: 0,
            }));

            addAttachments(
                {
                    data: formData,
                    id: ticketId,
                    type,
                    onUploadProgress: (progress) => {
                        setUploadProgress((prev) => ({
                            ...prev,
                            [type]: progress >= 100 ? 99 : progress,
                        }));
                    },
                },
                {
                    onSuccess: () => {
                        setUploadedTypes((prev) =>
                            prev.includes(type) ? prev : [...prev, type],
                        );

                        setUploadProgress((prev) => ({
                            ...prev,
                            [type]: 100,
                        }));

                        setValue(type, {
                            ...selectedFile,
                            uploaded: true,
                        });

                        clearErrors([type]);

                        setTimeout(() => {
                            setUploadProgress((prev) => ({
                                ...prev,
                                [type]: 0,
                            }));
                        }, 500);
                    },
                    onError: () => {
                        setUploadProgress((prev) => ({
                            ...prev,
                            [type]: 0,
                        }));
                    },
                },
            );
        });

    /**
     * Upload Handler
     */
    const handleUpload = async (fieldName: string) => {
        await onSubmit(fieldName)(); // your upload function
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

        return {
            hasAttachment: hasAtLeastOne,
            isValid,
        };
    };

    /**
     * On Next Handler
     */
    const onNext = async () => {
        const isIssueValid = await validateIssueForm?.();

        if (!isIssueValid) {
            scrollToIssueForm();
            return;
        }

        const { hasAttachment, isValid } = validateAttachments();

        // Attachment selected but not uploaded
        if (hasAttachment && !isValid) {
            setShowModal(false);
            return;
        }

        // No attachment selected
        if (!hasAttachment) {
            setShowModal(true);
            return;
        }

        completeSupportTicket(
            { ticketId },
            {
                onSuccess: async (res) => {
                    await invalidate(trackRequestKeys.single(draftId ?? ''));

                    await invalidate(trackRequestKeys.list(userId ?? ''));

                    setShowModal(false);

                    navigate('ThankYouScreen', {
                        title: 'Request Submitted',
                        subtext: `Your request ID is ${ticketRef}. we'll review it shortly. Need help? Visit the Help Center to raise a support ticket.`,
                        buttonName: 'Track Status',
                        onNavigate: () =>
                            replace('TrackDetailsScreen', {
                                id: res?.ticketId,
                                ref: res?.ticketRef,
                                type: 'SUPPORT',
                                backToProfile: true,
                            }),
                        type: 'help-center',
                    });
                },
            },
        );
    };

    /**
     * Not Attachment Added
     */
    const NotAttachmentAdded = () => {
        completeSupportTicket(
            { ticketId },
            {
                onSuccess: (res) => {
                    setShowModal(false);
                    navigate('ThankYouScreen', {
                        title: 'Request Submitted',
                        subtext: `Your request ID is ${ticketRef}. we'll review it shortly. Need help? Visit the Help Center to raise a support ticket.`,
                        buttonName: 'Track Status',
                        onNavigate: () =>
                            replace('TrackDetailsScreen', {
                                id: res?.ticketId,
                                ref: res?.ticketRef,
                                type: 'SUPPORT',
                                backToProfile: true,
                            }),
                        type: 'help-center',
                    });
                },
            },
        );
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
        uploadProgress,
        completeSupportTicketPending,
    };
};

export default useAttachmentViewModal;
