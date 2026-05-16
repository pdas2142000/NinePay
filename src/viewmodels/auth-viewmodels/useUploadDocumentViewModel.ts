/** React Imports */
import { useEffect, useMemo, useState } from 'react';
import { BackHandler } from 'react-native';

/** Local Imports */
import { documentTypeMap } from '../../views/auth/register-sccreen/helper';
import {
    UploadDocumentBuilder,
    UploadDocumentSchema,
} from '../../components/forms/core';
import { useUserProfile } from '../../context/user-profile-context/UserProfileContext';
import {
    UploadDocumentFormProps,
    UploadedFile,
} from '../../models/auth-models/uploadDocument.model';

/** Liabary */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
    useGetUserDocuments,
    useUploadDocuments,
} from '../../services/auth/auth.query';

/**Main Export */
const useUploadDocumentViewModel = ({
    nextStep,
    prevStep,
}: UploadDocumentFormProps) => {
    const { user, clearUser } = useUserProfile();

    /**
     * Form Hook
     */
    const { control, trigger, getValues } = useForm<any>({
        resolver: yupResolver(UploadDocumentSchema),
    });

    /**
     * APIs
     */
    const { mutate } = useUploadDocuments({
        userId: user?.userId ?? '',
    });

    const { data: uplodedDocumentsData } = useGetUserDocuments(
        user?.userId ?? '',
    );

    /**
     * States
     */
    const [loadingFiles, setLoadingFiles] = useState<Record<string, boolean>>(
        {},
    );
    const [uploadedFiles, setUploadedFiles] = useState<Record<string, boolean>>(
        {},
    );
    const [serverUploadedFiles, setServerUploadedFiles] = useState<
        Record<string, boolean>
    >({});

    /**
     * Merge Uploaded States
     */
    const mergedUploadedFiles = {
        ...serverUploadedFiles,
        ...uploadedFiles,
    };

    /**
     * Upload Fields
     */
    const uploadFields = UploadDocumentBuilder(control);

    /**
     * Uploaded Document Map
     */
    const uploadedDocumentMap = useMemo(() => {
        if (!uplodedDocumentsData?.documents) {
            return {};
        }

        const map: Record<string, UploadedFile> = {};

        uplodedDocumentsData.documents.forEach((doc) => {
            const fileData = {
                filename: doc.originalFilename,
                size: doc.fileSizeBytes,
                mimeType: doc.mimeType,
            };

            switch (doc.documentType) {
                case 'AADHAAR_FRONT':
                    map.aadhaar_front = fileData;
                    break;

                case 'AADHAAR_BACK':
                    map.aadhaar_back = fileData;
                    break;

                case 'PAN_CARD':
                    map.pan_card = fileData;
                    break;

                case 'SIGNATURE':
                    map.signature = fileData;
                    break;

                case 'SELFIE':
                    map.profile_picture = fileData;
                    break;
            }
        });

        return map;
    }, [uplodedDocumentsData]);

    /**
     * Upload Single File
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

        mutate(
            {
                formData,
                documentType: documentTypeMap[fieldName],
            },
            {
                onSuccess: () => {
                    /**
                     * Stop Loading
                     */
                    setLoadingFiles((prev: Record<string, boolean>) => ({
                        ...prev,
                        [fieldName]: false,
                    }));

                    /**
                     * Upload Success
                     */
                    setUploadedFiles((prev: Record<string, boolean>) => ({
                        ...prev,
                        [fieldName]: true,
                    }));
                },

                onError: (error) => {
                    console.log('Upload Error =>', error);
                    setLoadingFiles((prev: Record<string, boolean>) => ({
                        ...prev,
                        [fieldName]: false,
                    }));
                },
            },
        );
    };

    /**
     * Reset Upload Status
     */
    const resetUploadStatus = (fieldName: string) => {
        setUploadedFiles((prev: Record<string, boolean>) => ({
            ...prev,
            [fieldName]: false,
        }));
    };

    /**
     * Check All Uploaded
     */
    const isAllUploaded = uploadFields.every(
        (item) => mergedUploadedFiles[item.name],
    );

    /**
     * Set Uploaded Files From API
     */
    useEffect(() => {
        if (!uplodedDocumentsData?.documents) return;

        const uploadedStatus: Record<string, boolean> = {};

        uplodedDocumentsData.documents.forEach((doc: any) => {
            switch (doc.documentType) {
                case 'AADHAAR_FRONT':
                    uploadedStatus.aadhaar_front = true;
                    break;

                case 'AADHAAR_BACK':
                    uploadedStatus.aadhaar_back = true;
                    break;

                case 'PAN_CARD':
                    uploadedStatus.pan_card = true;
                    break;

                case 'SIGNATURE':
                    uploadedStatus.signature = true;
                    break;

                case 'SELFIE':
                    uploadedStatus.profile_picture = true;
                    break;
            }
        });

        setServerUploadedFiles(uploadedStatus);
        setUploadedFiles(uploadedStatus);
    }, [uplodedDocumentsData]);

    /**
     * Hardware Back Handler
     */
    useEffect(() => {
        const backAction = () => {
            clearUser();

            return false;
        };
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );
        return () => backHandler.remove();
    }, [clearUser]);

    return {
        uploadFields,
        loadingFiles,
        uploadedDocumentMap,
        mergedUploadedFiles,
        isAllUploaded,
        nextStep,
        prevStep,
        onSingleUpload,
        resetUploadStatus,
    };
};

export default useUploadDocumentViewModel;
