import { API } from '../../config/api';

export const WalletStatus = async (userId: string) => {
    const response = await API.get(`api/v1/users/wallets/${userId}/summary`);
    // const response = await API.get(
    //     `wallet/api/v1/users/wallets/${userId}/summary`,
    // );
    return response.data;
};
