import { DepositMoneyPayload } from '../../../models/content-models/wallet/wallet.model';
import { makeRequest } from '../../../components/common/make-request/MakeRequest';

export const DepositMenuallyDetails = async (
    data: DepositMoneyPayload,
    userId: string,
) => {
    console.log('request body', data);
    await makeRequest({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/recharge/${userId}`,
        data,
    });
};
export const DepositSlip = () => {};
