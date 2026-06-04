/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import useWalletViewModels from '../../../../viewmodels/content-viewmodels/useWalletViewModels';
import { colors } from '../../../../theme';
import { FileUploadForm } from '../../../../components/forms/fields/file-upload-form-refactor/FileUploadFormRefactor';

/**Components */
import AnimateView from '../../../../components/common/animate-view/AnimateView';
import Button from '../../../../components/common/button/Button';
import StatusButton from '../../../../components/common/status-button/StatusButton';

/**Types */
interface WalletDocumentProps {
    gstin?: string | null | undefined;
    WalletSubmissionId?: any;
}

/**Main Export */
const WalletDocument: React.FC<WalletDocumentProps> = ({
    gstin,
    WalletSubmissionId,
}) => {
    const {
        uploadSingleDocument,
        uploadingDocument,
        uploadedDocuments,
        documents,
        isPreviousUploaded,
        isAllRequiredDocumentsUploaded,
        onNavigation,
        resetUploadedDocument,
    } = useWalletViewModels(gstin, WalletSubmissionId);

    return (
        <View style={styles.np_form_container}>
            <View style={styles.np_form_content}>
                {documents.map((item, index) => {
                    if (item.type === 'file') {
                        return (
                            <FileUploadForm
                                key={index}
                                {...item}
                                disabled={!isPreviousUploaded(index)}
                                isUploaded={uploadedDocuments?.[item.name]}
                                onResetUpload={() =>
                                    resetUploadedDocument(item.name)
                                }
                            >
                                <View style={styles.np_btn_container}>
                                    <StatusButton
                                        {...{
                                            onPress: () =>
                                                uploadSingleDocument(
                                                    item.name,
                                                    item.docType,
                                                ),
                                            Color: uploadedDocuments?.[
                                                item.name
                                            ]
                                                ? colors.np_green + '12'
                                                : colors.np_orange + '12',
                                            textColor: uploadedDocuments?.[
                                                item.name
                                            ]
                                                ? colors.np_green
                                                : colors.np_orange,
                                            text: uploadedDocuments?.[item.name]
                                                ? 'Uploaded'
                                                : 'Upload',
                                            loading:
                                                uploadingDocument === item.name,
                                            isDesabled:
                                                uploadingDocument !== null ||
                                                uploadedDocuments?.[item.name],
                                        }}
                                    />
                                </View>
                            </FileUploadForm>
                        );
                    }
                })}
            </View>
            <AnimateView
                {...{
                    delay: 550,
                    initialScale: 0.9,
                }}
            >
                <Button
                    {...{
                        title: 'Next',
                        onPress: onNavigation,
                        loading: false,
                        disabled: !isAllRequiredDocumentsUploaded,
                    }}
                />
            </AnimateView>
        </View>
    );
};

export default WalletDocument;
