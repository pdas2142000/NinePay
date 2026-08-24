/**Local Import */
import { makeRequest } from '@core/network/makeRequest';
import {
    GstVerificationPayload,
    GstVerificationResponse,
    WalletSetupRequestPayload,
    WalletSubmissionDocumentResponse,
} from '../model/setupYourWallet.model';

/** Set Up Wallet */
export const setUpWallet = async (
    data: WalletSetupRequestPayload,
    userId: string,
): Promise<WalletSetupRequestPayload> => {
    return makeRequest<WalletSetupRequestPayload>({
        service: 'wallet',
        method: 'post',
        url: '/api/v1/users/wallet/activation',
        params: { userId, },
        data,
    });
};

/** Set Up Wallet Document */
export const setUpWalletDocument = async (
    data: FormData,
    userId: string,
    walletSubmissionId: string,
): Promise<WalletSubmissionDocumentResponse> => {
    return makeRequest<WalletSubmissionDocumentResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/${walletSubmissionId}`,
        data,
    });
};

/** Gst Verification */
export const verifyGst = async (
    data: GstVerificationPayload,
    userId: string,
): Promise<GstVerificationResponse> => {
    return makeRequest<GstVerificationResponse>({
        service: 'wallet',
        method: 'post',
        url: `/api/v1/users/wallet/${userId}/gst/verify`,
        params: { userId },
        data,
    });
};