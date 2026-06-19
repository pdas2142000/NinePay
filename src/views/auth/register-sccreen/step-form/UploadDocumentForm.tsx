/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import { FileUploadForm } from '../../../../components/forms/fields';
import { colors } from '../../../../theme';
import useUploadDocumentViewModel from '../../../../viewmodels/auth-viewmodels/useUploadDocumentViewModel';
import { UploadDocumentFormProps } from '../../../../models/auth-models/uploadDocument.model';

/**Components */
import StatusButton from '../../../../components/common/status-button/StatusButton';
import Button from '../../../../components/common/button/Button';

/*Main export*/
const UploadDocumentForm: React.FC<UploadDocumentFormProps> = ({
    nextStep,
    prevStep,
}) => {
    /**
     * Upload Document ViewModel
     */
    const {
        uploadFields, // upload document field list
        loadingFiles, // individual file loading states
        uploadedDocumentMap, // uploaded document details from api
        mergedUploadedFiles, // merged uploaded state (local + server)
        isAllUploaded, // check all documents uploaded
        onSingleUpload, // upload single document handler
        resetUploadStatus, // reset uploaded document status
    } = useUploadDocumentViewModel({
        nextStep,
        prevStep,
    });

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
            <View style={[styles.np_footer_wrapper, { gap: 3 }]}>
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
                        textColor: colors.np_text + 'D9',
                        text: 'Go Back',
                    }}
                />
            </View>
        </View>
    );
};

export default UploadDocumentForm;
