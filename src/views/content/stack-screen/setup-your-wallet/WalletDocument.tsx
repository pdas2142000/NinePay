import { View } from 'react-native';
import React from 'react';
import { SetupYourWalletStyles as styles } from './styles';
import useWalletViewModels from '../../../../viewmodels/content-viewmodels/useWalletViewModels';
import AnimateView from '../../../../components/animate-view/AnimateView';
import Button from '../../../../components/button/Button';

const WalletDocument: React.FC = () => {
    const {
        // handleSubmit,
        // onSingleUpload,
        // uploadFields,
        // mergedUploadedFiles,
        // loadingFiles,
    } = useWalletViewModels();

    return (
        <View style={styles.np_form_container}>
            <View style={styles.np_form_content}>
                {/* {uploadFields.map((item, index) => {
                    const isUploaded = mergedUploadedFiles[item.name];
                    if (item.type === 'file') {
                        return (
                            <FileUploadForm key={index} {...item}>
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
                                                loadingFiles[item.name] ||
                                                false,
                                            isDesabled: isUploaded,
                                        }}
                                    />
                                </View>
                            </FileUploadForm>
                        );
                    }
                })} */}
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
