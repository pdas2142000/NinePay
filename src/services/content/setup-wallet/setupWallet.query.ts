import { useMutation } from '@tanstack/react-query';
import { setUpWallet, setUpWalletDocument } from './setupWallet.api';
import { WalletSetupRequestPayload } from '../../../models/content-models/setupYourWallet';

/**
 * set up wallet
 * @param param0
 * @returns
 */
export const useSetUpWalletMutation = ({ userId }: any) => {
    return useMutation({
        mutationFn: (data: WalletSetupRequestPayload) =>
            setUpWallet(data, userId),
    });
};

export const useSetUpWalletDocuments = () => {
    return useMutation({
        mutationFn: ({
            data,
            userId,
            walletSubmissionId,
        }: {
            data: FormData;
            userId: string;
            walletSubmissionId: string;
        }) => setUpWalletDocument(data, userId, walletSubmissionId),
    });
};
