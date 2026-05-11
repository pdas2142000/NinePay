/**React Imports */
import { View } from 'react-native';
import React, { useState } from 'react';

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

    // loading state
    const [loadingFiles, setLoadingFiles] = useState<any>({});

    // success uploaded state
    const [uploadedFiles, setUploadedFiles] = useState<any>({});

    const onSingleUpload = async (fieldName: string) => {
       
        const isValid = await trigger(fieldName);

        if (!isValid) return;

        const fileData = getValues(fieldName);

        console.log('Uploading =>', fieldName, fileData);

        // start loading
        setLoadingFiles((prev: any) => ({
            ...prev,
            [fieldName]: true,
        }));

        // fake api delay 3 sec
        setTimeout(() => {
            // stop loading
            setLoadingFiles((prev: any) => ({
                ...prev,
                [fieldName]: false,
            }));

            // mark uploaded success
            setUploadedFiles((prev: any) => ({
                ...prev,
                [fieldName]: true,
            }));

            console.log('Upload Success =>', fieldName);
        }, 3000);
    };

    const resetUploadStatus = (fieldName: string) => {
        setUploadedFiles((prev: any) => ({
            ...prev,
            [fieldName]: false,
        }));
    };

    const uploadFields = UploadDocumentBuilder(control);

    // check all uploaded
    // const isAllUploaded = uploadFields.every(
    //     (item) => uploadedFiles[item.name],
    // );

    return (
        <View
            style={[styles.np_form_content, styles.np_upload_document_wraper]}
        >
            {uploadFields.map((item, index) => {
                const isLoading = loadingFiles[item.name];
                const isUploaded = uploadedFiles[item.name];

                if (item.type === 'file') {
                    return (
                        <FileUploadForm
                            key={index}
                            {...item}
                            onResetStatus={() => resetUploadStatus(item.name)}
                            isUploaded={isUploaded}
                            previousUploaded={
                                index === 0
                                    ? true
                                    : uploadedFiles[
                                          UploadDocumentBuilder(control)[
                                              index - 1
                                          ]?.name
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

                                        loading: isLoading,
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
                        // disabled: !isAllUploaded,
                        disabled: false,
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
