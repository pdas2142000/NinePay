/**Network */
import { makeRequest } from '@core/network/makeRequest';

/**Types */
import type {
    RegisterComplaintMutationParams,
    RegisterComplaintPayload,
    RegisterComplaintResponse,
} from '../model/raiseComplaint.model';

export const registerComplaint = ({
    userId,
    payload,
}: RegisterComplaintMutationParams): Promise<RegisterComplaintResponse> =>
    makeRequest<RegisterComplaintResponse, RegisterComplaintPayload>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/bbps/complaints/${userId}/register`,
        data: payload,
    });
