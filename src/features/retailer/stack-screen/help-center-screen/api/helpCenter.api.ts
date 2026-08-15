/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import {
    AddAttachmentProps,
    CompleteSupportTicketProps,
    CreateTicketMutationParams,
    TicketAttachmentResponse,
    TicketCreateResponse,
} from '../model/helpCenter.model';
import { SupportTicketDetailsResponse } from '@features/retailer/shared/model/retailerShared.model';

export const createSupportTicket = async ({
    data,
    userId,
    Type,
    UpdateTicketId,
}: CreateTicketMutationParams): Promise<TicketCreateResponse> => {
    return makeRequest<TicketCreateResponse>({
        service: 'wallet',
        method: Type ? 'patch' : 'post',
        url: `/api/v1/users/support/${
            Type ? `ticket/${UpdateTicketId}` : userId
        }`,
        data,
    });
};

export const addAttachments = async ({
    data,
    id,
    type,
    onUploadProgress,
}: AddAttachmentProps): Promise<TicketAttachmentResponse> => {
    return makeRequest<TicketAttachmentResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/support/${id}/attachments/${type}`,
        data,
        onUploadProgress: (event) => {
            const percent = Math.round(
                (event.loaded * 100) / (event.total || 1),
            );
            onUploadProgress?.(percent);
        },
    });
};

export const completeSupportTicket = async ({
    ticketId,
}: CompleteSupportTicketProps): Promise<SupportTicketDetailsResponse> => {
    return makeRequest<SupportTicketDetailsResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/support/ticket/${ticketId}/submit`,
    });
};
