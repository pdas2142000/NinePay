import { makeRequest } from '@comp/make-request/MakeRequest';
import {
    WalletSetupRequestPayload,
    WalletSubmissionDocumentResponse,
} from '@models/content-models/setupYourWallet';

/**
 * set up wallet
 * @param data
 * @param userId
 * @returns
 */
export const setUpWallet = async (
    data: WalletSetupRequestPayload,
    userId: string,
): Promise<WalletSetupRequestPayload> => {
    return makeRequest<WalletSetupRequestPayload>({
        service: 'wallet',
        method: 'post',
        url: '/api/v1/users/wallet/activation',
        params: {
            userId,
        },
        data,
    });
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
): Promise<WalletSubmissionDocumentResponse> => {
    console.log('walletSubmissionId', walletSubmissionId);
    return makeRequest<WalletSubmissionDocumentResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/${walletSubmissionId}`,
        data,
    });
};
