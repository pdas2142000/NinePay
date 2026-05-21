import { useForm } from 'react-hook-form';
import { WalletDocumentBuilder } from '../../components/forms/core/form-builders/walletDocumentBuilder';
import { useState } from 'react';

const useWalletViewModels = () => {
    /**
     * States
     */
    const [loadingFiles, setLoadingFiles] = useState<Record<string, boolean>>(
        {},
    );
    // const [uploadedFiles, setUploadedFiles] = useState<Record<string, boolean>>(
    //     {},
    // );
    // const [serverUploadedFiles, setServerUploadedFiles] = useState<
    //     Record<string, boolean>
    // >({});

    /**
     * Form Hook
     */
    const { control, handleSubmit, getValues, trigger } = useForm();

    /**
     * Handlers
     */
    const uploadFields = WalletDocumentBuilder(control);

    /**
     * Merged Uploaded Files
     */
    // const mergedUploadedFiles = {
    //     ...serverUploadedFiles,
    //     ...uploadedFiles,
    // };

    /**
     * Submit Handler
     * @param data
     */
    const onSingleUpload = async (fieldName: string) => {
        const isValid = await trigger(fieldName);

        if (!isValid) return;

        const fileData = getValues(fieldName);

        if (!fileData?.path) return;

        /**
         * Start Loading
         */
        setLoadingFiles((prev: Record<string, boolean>) => ({
            ...prev,
            [fieldName]: true,
        }));

        const formData = new FormData();

        formData.append('file', {
            uri: fileData.path,
            type: fileData.mime,
            name: fileData.filename,
        });

        // mutate(
        //     {
        //         formData,
        //         documentType: documentTypeMap[fieldName],
        //     },
        //     {
        //         onSuccess: () => {
        //             /**
        //              * Stop Loading
        //              */
        //             setLoadingFiles((prev: Record<string, boolean>) => ({
        //                 ...prev,
        //                 [fieldName]: false,
        //             }));

        //             /**
        //              * Upload Success
        //              */
        //             setUploadedFiles((prev: Record<string, boolean>) => ({
        //                 ...prev,
        //                 [fieldName]: true,
        //             }));
        //         },

        //         onError: (error: any) => {
        //             console.log('Upload Error =>', error);
        //             setLoadingFiles((prev: Record<string, boolean>) => ({
        //                 ...prev,
        //                 [fieldName]: false,
        //             }));
        //         },
        //     },
        // );
    };

    /**
     * Return
     */
    return {
        handleSubmit,
        onSingleUpload,
        uploadFields,
        // mergedUploadedFiles,
        loadingFiles,
    };
};

export default useWalletViewModels;
