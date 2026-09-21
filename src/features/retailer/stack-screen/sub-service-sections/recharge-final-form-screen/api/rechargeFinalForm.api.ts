import { makeRequest } from '@core/network/makeRequest';
import type {
    RechargeCreatePayload,
    RechargeCreateResponse,
} from '../model/rechargeFinalForm.model';

export const createRecharge = (
    userId: string,
    payload: RechargeCreatePayload,
) =>
    makeRequest<RechargeCreateResponse, RechargeCreatePayload>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/${encodeURIComponent(userId)}/recharge/create`,
        data: payload,
    });
