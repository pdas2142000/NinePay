/**React Imports */
import { useState } from 'react';

/**Liabary */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/**Local Import */
import { useToast } from '../../context/toast-context/ToastContext';
import { WalletDocumentSchema } from '../../components/forms/core/form-schemas/walletDocumentSchema';
import { WalletDocumentBuilder } from '../../components/forms/core/form-builders/walletDocumentBuilder';
import { replace } from '../../navigation/navigationService';
import { useAuth } from '../../context/auth-context/AuthContext';
import { useSetUpWalletDocuments } from '../../services/content/setup-wallet/setupWallet.query';
import { handleApiError } from '../../utils/handleApiError';
import { useInvalidateQueries } from '@hooks/useInvalidateQueries';
import { queryKeys } from '@services/config/queryKeys';

/**Main Export */
const useWalletViewModels = (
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
                        handleApiError(err, showToast);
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
        await invalidate(queryKeys.walletStatusKey(userId ?? ''));
        replace('ThankYouScreen', {
            title: 'Your Wallet Setup Request Has Been Submitted',
            subtext:
                'Your documents are under review. Your wallet will be activated after verification',
            isHome: true,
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

export default useWalletViewModels;
