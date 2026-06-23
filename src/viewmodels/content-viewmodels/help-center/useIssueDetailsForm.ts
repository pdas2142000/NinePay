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
    setIsAttachmentDisabled
}: IssueDetailsFormProps) => {
    /**
     * form control and validation using react-hook-form and yup
     */
    const { control, handleSubmit, watch, trigger } =
        useForm<IssueDetailsFormValues>({
            resolver: yupResolver(HelpCenterSchema), // form validation
            mode: 'onChange', // form validation
        });

    const { extractUserData, userId } = useAuth();
    const { showToast } = useToast();
    const { invalidate } = useInvalidateQueries();

    const DisplayId = extractUserData()?.['cognito:username'];

    const { mutate: createTicket, isPending: createTicketPending, isSuccess } =
        useCreateSupportTicketMutation();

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
        console.log(data);
        const payload: TicketPayload = {
            displayId: DisplayId ?? '',
            category: data?.category,
            subcategory: data?.sub_category,
            message: data?.description,
        };

        if (!userId) return;
        createTicket(
            { data: payload, userId },
            {
                onSuccess: async (res) => {
                    if (!res?.ticketId) return;
                    setTicketId({
                        id: res.ticketId,
                        ref: res.ticketRef,
                    });
                    setIsAttachmentDisabled(false);
                    await invalidate(queryKeys.TrackRequestKey(userId));
                    showToast('success', 'Ticket created successfully.');
                },
            },
        );
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        subCategoryOptions,
        createTicketPending,
        isSuccess
    };
};

export default useIssueDetailsForm;
