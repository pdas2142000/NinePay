import { View } from 'react-native';
import React from 'react';
import { SetupYourWalletStyles as styles } from './styles';
import useWalletViewModels from '../../../../viewmodels/content-viewmodels/useWalletViewModels';
import AnimateView from '../../../../components/animate-view/AnimateView';
import Button from '../../../../components/button/Button';
import StatusButton from '../../../../components/status-button/StatusButton';
import { colors } from '../../../../theme';
import { WalletDocumentBuilder } from '../../../../components/forms/core/form-builders/walletDocumentBuilder';
import { FileUploadForm } from '../../../../components/forms/fields/file-upload-form-refactor/FileUploadFormRefactor';
import { replace } from '../../../../navigation/navigationService';

interface WalletDocumentProps {
    gstin?: string | null | undefined;
}

const WalletDocument: React.FC<WalletDocumentProps> = ({ gstin }) => {
    const {
        control,
        uploadSingleDocument,
        uploadingDocument,
        uploadedDocuments,
    } = useWalletViewModels();

    const documents = WalletDocumentBuilder(control, gstin);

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

    const isAllRequiredDocumentsUploaded = documents
        .filter((item) => !item.isOptional)
        .every((item) => uploadedDocuments?.[item.name]);

    const onNavigation = () => {
        replace('ThankYouScreen', {
            title: 'Your Wallet Setup Request Has Been Submitted',
            subtext:
                'Your documents are under review. Your wallet will be activated after verification',
            isHome: true,
        });
    };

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
                                                uploadingDocument !== null,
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
