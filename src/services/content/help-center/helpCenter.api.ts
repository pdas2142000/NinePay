import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    AddAttachmentProps,
    CreateTicketMutationParams,
    TicketAttachmentResponse,
    TicketCreateResponse,
} from '../../../models/content-models/help-center/helpCenter.model';
import { SingleTicketDetailsResponse } from '@models/content-models/track-request/TrackRequestSingle.model';

/**
 * create support ticket
 * @param param0
 * @returns
 */
export const createSupportTicket = async ({
    data,
    userId,
}: CreateTicketMutationParams): Promise<TicketCreateResponse> => {
    return makeRequest<TicketCreateResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/support/${userId}`,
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

export const completeSupportTicket = async (
    ticketId: string | null,
): Promise<SingleTicketDetailsResponse> => {
    return makeRequest<SingleTicketDetailsResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/support/ticket/${ticketId}/submit`,
    });
};
