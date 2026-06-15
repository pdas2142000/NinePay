import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    CreateTicketMutationParams,
    TicketCreateResponse,
} from '../../../models/content-models/help-center/helpCenter.model';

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
