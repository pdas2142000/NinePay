import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useToast } from '../../context/toast-context/ToastContext';
import { yupResolver } from '@hookform/resolvers/yup';
import { WalletDocumentSchema } from '../../components/forms/core/form-schemas/walletDocumentSchema';

const useWalletViewModels = () => {
    const [uploadingDocument, setUploadingDocument] = useState<string | null>(
        null,
    );
    const [uploadedDocuments, setUploadedDocuments] = useState<
        Record<string, boolean>
    >({});

    const { control, watch, getValues, trigger } = useForm<any>({
        resolver: yupResolver(WalletDocumentSchema),
        mode: 'onChange',
    });
    const { showToast } = useToast();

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
     * Return
     */
    return {
        control,
        watch,
        uploadSingleDocument,
        uploadingDocument,
        uploadedDocuments,
    };
};

export default useWalletViewModels;
