import { WalletSetupRequestPayload } from '../../../models/content-models/setupYourWallet';
import { API } from '../../config/api';

/**
 * set up wallet
 * @param data
 * @param userId
 * @returns
 */
export const setUpWallet = async (
    data: WalletSetupRequestPayload,
    userId: string,
) => {
    // const response = await API.post(
    //     `api/v1/users/wallet/activation?userId=${userId}`,
    //     data,
    // );
    const response = await API.post(
        `wallet/api/v1/users/wallet/activation?userId=${userId}`,
        data,
    );
    return response.data;
};

/**
 * Upload wallet document(s) for a wallet submission.
 * @param data
 * @param userId
 * @param walletSubmissionId
 * @returns
 */
export const setUpWalletDocument = async (
    data: FormData,
    userId: string,
    walletSubmissionId: string,
) => {
    const response = await API.post(
        `wallet/api/v1/users/wallet/${userId}/${walletSubmissionId}`,
        // `api/v1/users/wallet/${userId}/${walletSubmissionId}`,
        data,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        },
    );
    return response.data;
};
