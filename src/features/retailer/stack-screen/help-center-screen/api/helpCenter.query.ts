/**Library */
import { useMutation } from '@tanstack/react-query';

/**Local Import */
import {
    AddAttachmentProps,
    CompleteSupportTicketProps,
    CreateTicketMutationParams,
} from '../model/helpCenter.model';
import {
    addAttachments,
    completeSupportTicket,
    createSupportTicket,
} from './helpCenter.api';

export const useCreateSupportTicketMutation = () => {
    return useMutation({
        mutationFn: (params: CreateTicketMutationParams) =>
            createSupportTicket(params),
    });
};

/**
 * create support attachments
 */
export const useAddAttachments = () => {
    return useMutation({
        mutationFn: (params: AddAttachmentProps) => addAttachments(params),
    });
};

/**
 * create support attachments
 */
export const useCompleteSupportTicket = () => {
    return useMutation({
        mutationFn: (params: CompleteSupportTicketProps) =>
            completeSupportTicket(params),
    });
};
