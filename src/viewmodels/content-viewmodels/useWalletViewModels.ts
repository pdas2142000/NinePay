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

/**Main Export */
const useWalletViewModels = (gstin?: string | null | undefined) => {
    const [uploadingDocument, setUploadingDocument] = useState<string | null>(
        null,
    );
    const [uploadedDocuments, setUploadedDocuments] = useState<
        Record<string, boolean>
    >({});

    /**
     * Form Handler
     */
    const { control, watch, getValues, trigger } = useForm<any>({
        resolver: yupResolver(WalletDocumentSchema),
        mode: 'onChange',
    });

    /**
     * Toast
     */
    const { showToast } = useToast();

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

            console.log('object', file);

            setUploadingDocument(fieldName);

            const formData = new FormData();

            formData.append('document_type', docType);

            formData.append('file', {
                uri: file.path || file.uri,
                type: file.mime,
                name: file.filename || 'document.jpg',
            });

            /**
             * API CALL
             */

            // await uploadWalletDocument(formData);

            await new Promise<void>((resolve) => setTimeout(resolve, 2000));

            setUploadedDocuments((prev) => ({
                ...prev,
                [fieldName]: true,
            }));

            showToast('success', 'Document uploaded successfully');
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
    const onNavigation = () => {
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
        resetUploadedDocument
    };
};

export default useWalletViewModels;
