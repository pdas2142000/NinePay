import { makeRequest } from '../../../components/common/make-request/MakeRequest';
import {
    DepositMoneyPayload,
    DepositMoneyResponse,
} from '../../../models/content-models/wallet/wallet.model';

export const DepositMenuallyDetails = async (
    data: DepositMoneyPayload,
    userId: string,
): Promise<DepositMoneyResponse> => {
    return makeRequest<DepositMoneyResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/recharge/${userId}`,
        data,
    });
};

export const DepositSlip = () => {};
