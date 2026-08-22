/**React Imports */
import { useState } from 'react';

/**Library */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { WalletDocumentSchema } from '../schema/wallet-document.schema';
import { WalletDocumentBuilder } from '../builder/wallet-document.builder';
import { replace } from '@navigation/navigationService';
import { useSetUpWalletDocuments } from '../api/setupYourWallet.query';
import { homeKeys } from '@features/retailer/tab-screen/home-screen/api/home.key';

/**Context */
import { useToast } from '@store/toast/toast.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import { useInvalidateQueries } from '@hooks';

const useWalletViewModel = (
    gstin?: string | null | undefined,
    WalletSubmissionId?: string,
) => {
    const [uploadingDocument, setUploadingDocument] = useState<string | null>(
        null,
    );
    const [uploadedDocuments, setUploadedDocuments] = useState<
        Record<string, boolean>
    >({});

    /**context */
    const { userId } = useAuth();
    const { showToast } = useToast();

    /**hooks */
    const { invalidate } = useInvalidateQueries();

    const { mutate: UploadWalletDocument } = useSetUpWalletDocuments();

    /**
     * Form Handler
     */
    const { control, watch, getValues, trigger } = useForm<any>({
        resolver: yupResolver(WalletDocumentSchema),
        mode: 'onChange',
    });

    /**
     * Upload Single Document Handler
     * @param fieldName
     * @param docType
     * @returns
     */
    const uploadSingleDocument = async (fieldName: string, docType: string) => {
        try {
            // trigger field validation
            const isValid = await trigger(fieldName);

            if (!isValid) {
                return;
            }

            const file = getValues(fieldName);

            setUploadingDocument(fieldName);

            const formData = new FormData();

            formData.append('documentTypes', docType);

            formData.append('files', {
                uri: file.path || file.uri,
                type: file.mime,
                name: file.filename || 'document.jpg',
            } as any);

            /**
             * API CALL
             */

            await UploadWalletDocument(
                {
                    data: formData,
                    userId: userId || '',
                    walletSubmissionId: WalletSubmissionId || '',
                },
                {
                    onSuccess: () => {
                        setUploadedDocuments((prev) => ({
                            ...prev,
                            [fieldName]: true,
                        }));
                        showToast('success', 'Document uploaded successfully');
                    },
                    onError: (err) => {
                        showToast(
                            'error',
                            err?.message ??
                                'Something went wrong. Please try again',
                        );
                    },
                },
            );

            await new Promise<void>((resolve) => setTimeout(resolve, 2000));
        } catch (error) {
            console.log(error);

            showToast('error', 'Something went wrong');
        } finally {
            setUploadingDocument(null);
        }
    };

    /**
     * Wallet Documents
     */
    const documents = WalletDocumentBuilder(control, gstin);

    /**
     * Check if previous field is uploaded
     * @param index
     * @returns
     */
    const isPreviousUploaded = (index: number) => {
        const currentItem = documents[index];
        // optional field always enabled
        if (currentItem?.isOptional) {
            return true;
        }
        if (index === 0) {
            return true;
        }
        const previousField = documents[index - 1]?.name;
        return !!uploadedDocuments?.[previousField];
    };

    /**
     * Check if all required documents are uploaded
     */
    const isAllRequiredDocumentsUploaded = documents
        .filter((item) => !item.isOptional)
        .every((item) => uploadedDocuments?.[item.name]);

    /**
     * On Navigation
     */
    const onNavigation = async () => {
        await invalidate(homeKeys.walletStatus(userId ?? ''));
        replace('ThankYouScreen', {
            title: 'Your Wallet Setup Request Has Been Submitted',
            subtext:
                'Your documents are under review. Your wallet will be activated after verification',
        });
    };

    /**
     * Reset Uploaded Document
     * @param fieldName
     */
    const resetUploadedDocument = (fieldName: string) => {
        setUploadedDocuments((prev) => ({
            ...prev,
            [fieldName]: false,
        }));
    };

    /**
     * Return
     */
    return {
        control,
        watch,
        uploadSingleDocument,
        uploadingDocument,
        uploadedDocuments,
        documents,
        isPreviousUploaded,
        isAllRequiredDocumentsUploaded,
        onNavigation,
        resetUploadedDocument,
    };
};

export default useWalletViewModel;
