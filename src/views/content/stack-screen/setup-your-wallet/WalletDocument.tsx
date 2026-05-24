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

const WalletDocument: React.FC = () => {
    const { control } = useWalletViewModels();

    return (
        <View style={styles.np_form_container}>
            <View style={styles.np_form_content}>
                {WalletDocumentBuilder(control).map((item, index) => {
                    if (item.type === 'file') {
                        return (
                            <FileUploadForm key={index} {...item}>
                                <View style={styles.np_btn_container}>
                                    <StatusButton
                                        {...{
                                            onPress: () => {},
                                            Color: colors.np_orange + '12',
                                            textColor: colors.np_orange,
                                            text: 'Upload',
                                            loading: false,
                                            isDesabled: false,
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
                        onPress: () => {},
                        loading: false,
                        disabled: false,
                    }}
                />
            </AnimateView>
        </View>
    );
};

export default WalletDocument;
