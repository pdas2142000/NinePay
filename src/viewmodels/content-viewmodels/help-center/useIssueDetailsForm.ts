/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Local Import */
import { HelpCenterSchema } from '../../../components/forms/core/form-schemas';
import {
    IssueDetailsFormProps,
    IssueDetailsFormValues,
    TicketPayload,
} from '../../../models/content-models/help-center/helpCenter.model';
import { HelpCenterSubCategoryOptions } from '../../../views/content/stack-screen/help-center-screen/helper';
import { useCreateSupportTicketMutation } from '../../../services/content/help-center/helpCenter.query';
import { useAuth } from '../../../context/auth-context/AuthContext';
import { useToast } from '../../../context/toast-context/ToastContext';
import { useInvalidateQueries } from '@hooks/useInvalidateQueries';
import { queryKeys } from '../../../services/config/queryKeys';
import { useEffect } from 'react';

/** Main Export */
const useIssueDetailsForm = ({
    setTicketId,
    issueFormRef,
    setIsAttachmentDisabled,
    singleTicketData,
}: IssueDetailsFormProps) => {
    /**
     * form control and validation using react-hook-form and yup
     */
    const { control, handleSubmit, watch, trigger, setValue } =
        useForm<IssueDetailsFormValues>({
            resolver: yupResolver(HelpCenterSchema), // form validation
            mode: 'onChange', // form validation
        });

    const { extractUserData, userId } = useAuth();
    const { showToast } = useToast();
    const { invalidate } = useInvalidateQueries();

    const DisplayId = extractUserData()?.['cognito:username'];

    const Type = singleTicketData?.status === 'DRAFT';
    const UpdateTicketId = singleTicketData?.ticketId ?? null;

    const {
        mutate: createTicket,
        isPending: createTicketPending,
        isSuccess,
    } = useCreateSupportTicketMutation();

    useEffect(() => {
        issueFormRef.current = async () => {
            const isValid = await trigger(); // show errors
            return isValid;
        };
    }, [trigger, issueFormRef]);

    /**
     * Watch category
     */
    const selectedCategory = watch('category');

    /**
     * Watch sub-category options based on selected category
     */
    const subCategoryOptions =
        HelpCenterSubCategoryOptions.find(
            (item) => item.id === selectedCategory,
        )?.subCategories || [];

    /**
     * Handle form submission
     * @param data
     */
    const onSubmit = (data: IssueDetailsFormValues) => {
        const payload: TicketPayload = {
            displayId: DisplayId ?? '',
            category: data?.category,
            subcategory: data?.sub_category,
            message: data?.description,
        };

        if (!userId) return;
        createTicket(
            { data: payload, userId, Type, UpdateTicketId },
            {
                onSuccess: async (res) => {
                    if (!res?.ticketId) return;
                    setTicketId({
                        id: res.ticketId,
                        ref: res.ticketRef,
                    });
                    setIsAttachmentDisabled(false);
                    await invalidate(
                        queryKeys.TrackRequestBaseKey(userId ?? ''),
                    );
                    await invalidate(
                        queryKeys.SingleTrackRequestKey(UpdateTicketId ?? ''),
                    );
                    showToast(
                        'success',
                        Type
                            ? 'Ticket updated successfully.'
                            : 'Ticket created successfully.',
                    );
                },
            },
        );
    };

    useEffect(() => {
        if (!singleTicketData) return;

        setValue('category', singleTicketData.category);
        setValue('sub_category', singleTicketData.subCategory);
        setValue('description', singleTicketData.message);
    }, [singleTicketData, setValue]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        subCategoryOptions,
        createTicketPending,
        isSuccess,
        isDraftUpdate: Type,
    };
};

export default useIssueDetailsForm;
