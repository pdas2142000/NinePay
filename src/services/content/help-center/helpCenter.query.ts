import { useMutation } from '@tanstack/react-query';
import { CreateTicketMutationParams } from '../../../models/content-models/help-center/helpCenter.model';
import { createSupportTicket } from './helpCenter.api';

export const useCreateSupportTicketMutation = () => {
    return useMutation({
        mutationFn: (params: CreateTicketMutationParams) =>
            createSupportTicket(params),
    });
};
