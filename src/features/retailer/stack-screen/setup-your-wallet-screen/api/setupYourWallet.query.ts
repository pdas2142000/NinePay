import { useMutation } from '@tanstack/react-query';
import { setUpWallet, setUpWalletDocument } from './setupYourWallet.api';
import {
    SetUpWalletMutationParams,
    useSetUpWalletDocumentsProps,
} from '../model/walletDocument.model';

/**
 * set up wallet
 * @param param0
 * @returns
 */
export const useSetUpWalletMutation = () => {
    return useMutation({
        mutationFn: ({ payload, userId }: SetUpWalletMutationParams) =>
            setUpWallet(payload, userId ?? ''),
    });
};

/**
 *
 * @returns
 */
export const useSetUpWalletDocuments = () => {
    return useMutation({
        mutationFn: ({
            data,
            userId,
            walletSubmissionId,
        }: useSetUpWalletDocumentsProps) =>
            setUpWalletDocument(data, userId, walletSubmissionId),
    });
};
