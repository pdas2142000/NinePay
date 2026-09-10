/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import useWalletViewModel from '../viewmodel/useWalletViewModel';

/**Components */
import { FileUploadForm } from '@formFields';
import AnimateView from '@comp/animate-view';
import Button from '@comp/button';
import StatusButton from '@comp/status-button';
import SectionHeader from '@comp/section-header';

/**Styles */
import { SetupYourWalletStyles as styles } from './styles';
import { colors } from '@theme';
import type { LocationData } from '@core/media/location.service';

interface WalletDocumentProps {
    shopPhotoLocation?: LocationData | null;
    gstin?: string | null | undefined;
    WalletSubmissionId?: any;
}

/**Main Export */
const WalletDocument: React.FC<WalletDocumentProps> = ({
    gstin,
    WalletSubmissionId,
    shopPhotoLocation,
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
    } = useWalletViewModel(gstin, WalletSubmissionId);

    return (
        <View style={styles.np_form_container}>
            <SectionHeader
                title="Upload Documents"
                subtitle="Upload each document in the order shown below"
                style={styles.np_document_heading}
            />
            <View style={styles.np_form_content}>
                {documents.map((item, index) => {
                    if (item.type === 'file') {
                        return (
                            <FileUploadForm
                                key={index}
                                {...item}
                                timestampLocation={item.name === 'shop_photo' ? shopPhotoLocation : undefined}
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
                        title: 'Submit',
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
