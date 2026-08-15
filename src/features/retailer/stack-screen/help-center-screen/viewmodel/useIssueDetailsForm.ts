/**React Imports */
import { useEffect } from 'react';

/**Library */
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Local Import */
import { HelpCenterSchema } from '../schema/help-center.schema';
import {
    IssueDetailsFormProps,
    IssueDetailsFormValues,
    TicketPayload,
} from '../model/helpCenter.model';
import { HelpCenterSubCategoryOptions } from '../helper/help-center.helper';
import { useCreateSupportTicketMutation } from '../api/helpCenter.query';
import { trackRequestKeys } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.key';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Hooks */
import { useInvalidateQueries } from '@hooks';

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
                        trackRequestKeys.base(userId ?? ''),
                    );
                    await invalidate(
                        trackRequestKeys.single(UpdateTicketId ?? ''),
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
