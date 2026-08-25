/**Library */
import { useMutation } from '@tanstack/react-query';

/**Local Import */
import { setUpWallet, setUpWalletDocument, verifyGst } from './setupYourWallet.api';
import {
    SetUpWalletMutationParams, useSetUpWalletDocumentsProps,
} from '../model/walletDocument.model';

/** Set Up Wallet */
export const useSetUpWalletMutation = () => {
    return useMutation({
        mutationFn: ({ payload, userId }: SetUpWalletMutationParams) =>
            setUpWallet(payload, userId ?? ''),
    });
};

/** Set Up Wallet Document */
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

/** Verify Gst Mutation */
export const useVerifyGstMutation = () =>
    useMutation({
        mutationFn: ({
            gstin,
            userId,
        }: {
            gstin: string;
            userId: string;
        }) => verifyGst({ gstin }, userId),
    });