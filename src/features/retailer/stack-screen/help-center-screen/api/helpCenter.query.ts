import { useMutation } from '@tanstack/react-query';
import {
    AddAttachmentProps,
    CreateTicketMutationParams,
} from '../model/helpCenter.model';
import {
    addAttachments,
    completeSupportTicket,
    createSupportTicket,
} from './helpCenter.api';
import { CompleteSupportTicketProps } from '@features/retailer/stack-screen/track-request-single-screen/model/trackRequestDetails.model';

/**
 * create support ticket
 * @returns
 */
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
