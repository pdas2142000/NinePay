/**React Imports */
import { BackHandler, View } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';

/** Liabary*/
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

/*Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import { FileUploadForm } from '../../../../components/forms/fields';
import {
    UploadDocumentBuilder,
    UploadDocumentSchema,
} from '../../../../components/forms/core';
import { colors } from '../../../../theme';

/**Components */
import StatusButton from '../../../../components/status-button/StatusButton';
import Button from '../../../../components/button/Button';
import { useUserProfile } from '../../../../context/user-profile-context/UserProfileContext';
import {
    useGetUserDocuments,
    useUploadDocuments,
} from '../../../../viewmodels/auth-viewmodels/registerViewmodels';
import { documentTypeMap } from '../helper';

interface UploadDocumentFormProps {
    nextStep: () => void;
    prevStep: () => void;
}

/*Main export*/
const UploadDocumentForm: React.FC<UploadDocumentFormProps> = ({
    nextStep,
    prevStep,
}) => {
    const { control, trigger, getValues } = useForm<any>({
        resolver: yupResolver(UploadDocumentSchema),
    });

    const { user, clearUser } = useUserProfile();
    const { mutate } = useUploadDocuments({
        userId: user?.userId ?? '',
    });
    const { data: uplodedDocumentsData } = useGetUserDocuments(
        user?.userId ?? '',
    );

    // loading state
    const [loadingFiles, setLoadingFiles] = useState<any>({});

    // success uploaded state
    const [uploadedFiles, setUploadedFiles] = useState<any>({});

    const [serverUploadedFiles, setServerUploadedFiles] = useState<
        Record<string, boolean>
    >({});

    // merge both states
    const mergedUploadedFiles = {
        ...serverUploadedFiles,
        ...uploadedFiles,
    };

    // uploaded document details map
    const uploadedDocumentMap = useMemo(() => {
        if (!uplodedDocumentsData?.documents) return {};

        const map: Record<string, any> = {};

        uplodedDocumentsData.documents.forEach((doc: any) => {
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

    const onSingleUpload = async (fieldName: string) => {
        const isValid = await trigger(fieldName);

        if (!isValid) return;

        const fileData = getValues(fieldName);

        // safety check
        if (!fileData?.path) return;

        // start loading
        setLoadingFiles((prev: any) => ({
            ...prev,
            [fieldName]: true,
        }));

        const formData = new FormData();

        formData.append('file', {
            uri: fileData.path,
            type: fileData.mime,
            name: fileData.filename,
        } as any);

        mutate(
            {
                formData,
                documentType: documentTypeMap[fieldName],
            },
            {
                onSuccess: () => {
                    // stop loading
                    setLoadingFiles((prev: any) => ({
                        ...prev,
                        [fieldName]: false,
                    }));

                    // upload success
                    setUploadedFiles((prev: any) => ({
                        ...prev,
                        [fieldName]: true,
                    }));
                },

                onError: (error) => {
                    console.log('Upload Error =>', error);
                    setLoadingFiles((prev: any) => ({
                        ...prev,
                        [fieldName]: false,
                    }));
                },
            },
        );
    };

    const resetUploadStatus = (fieldName: string) => {
        setUploadedFiles((prev: any) => ({
            ...prev,
            [fieldName]: false,
        }));
    };

    const uploadFields = UploadDocumentBuilder(control);

    // check all uploaded
    const isAllUploaded = uploadFields.every(
        (item) => mergedUploadedFiles[item.name],
    );

    // set uploaded data from api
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

    useEffect(() => {
        const backAction = () => {
            clearUser();
            return false; // allow default back action
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );

        return () => backHandler.remove();
    }, [clearUser]);

    return (
        <View
            style={[styles.np_form_content, styles.np_upload_document_wraper]}
        >
            {uploadFields.map((item, index) => {
                const isUploaded = mergedUploadedFiles[item.name];

                if (item.type === 'file') {
                    return (
                        <FileUploadForm
                            key={index}
                            {...item}
                            onResetStatus={() => resetUploadStatus(item.name)}
                            isUploaded={isUploaded}
                            uploadedDocument={uploadedDocumentMap[item.name]}
                            previousUploaded={
                                index === 0
                                    ? true
                                    : !!mergedUploadedFiles[
                                          uploadFields[index - 1]?.name
                                      ]
                            }
                        >
                            <View style={styles.np_btn_container}>
                                <StatusButton
                                    {...{
                                        onPress: () =>
                                            onSingleUpload(item.name),

                                        Color: isUploaded
                                            ? colors.np_green + '12'
                                            : colors.np_orange + '12',

                                        textColor: isUploaded
                                            ? colors.np_green
                                            : colors.np_orange,

                                        text: isUploaded
                                            ? 'Uploaded'
                                            : 'Upload',

                                        loading:
                                            loadingFiles[item.name] || false,
                                        isDesabled: isUploaded,
                                    }}
                                />
                            </View>
                        </FileUploadForm>
                    );
                }
            })}
            <View style={styles.np_footer_wrapper}>
                <Button
                    {...{
                        title: 'Next',
                        onPress: nextStep,
                        loading: false,
                        disabled: !isAllUploaded,
                    }}
                />
                <StatusButton
                    {...{
                        onPress: prevStep,
                        Color: colors.np_primary + '12',
                        textColor: colors.np_secondary,
                        text: 'Go Back',
                    }}
                />
            </View>
        </View>
    );
};

export default UploadDocumentForm;
