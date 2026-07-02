import { useMutation } from '@tanstack/react-query';
import {
    AddAttachmentProps,
    CreateTicketMutationParams,
} from '../../../models/content-models/help-center/helpCenter.model';
import {
    addAttachments,
    completeSupportTicket,
    createSupportTicket,
} from './helpCenter.api';
import { CompleteSupportTicketProps } from '@models/content-models/track-request/TrackRequestSingle.model';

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
