/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import UploadsFileds from './UploadsFileds';

/**Components */
import Button from '../../../../components/common/button/Button';

/** Main Export */
const AttachmentForm: React.FC = () => {
    return (
        <>
            <View style={[styles.np_form_container, styles.np_atachment_box]}>
                <UploadsFileds
                    {...{
                        headerTitle: 'Upload Photos',
                        headerSubText: 'Add photos to help explain your issue.',
                        onPress: () => {},
                        inputPlaceholder: 'Tap to upload photos',
                        placeHolderSubText:
                            'Supported formats: JPG, PNG. Max size: 5MB.',
                        buttonText: 'Upload Photos',
                    }}
                />
                <UploadsFileds
                    {...{
                        headerTitle: 'Upload Videos',
                        headerSubText: 'Add videos to help explain your issue.',
                        onPress: () => {},
                        inputPlaceholder: 'Tap to upload videos',
                        placeHolderSubText:
                            'Supported formats: MP4, MOV. Max size: 50MB.',
                        buttonText: 'Upload Video',
                    }}
                />
                <UploadsFileds
                    {...{
                        headerTitle: 'Voice Recording',
                        headerSubText: 'Add a voice recording about the issue.',
                        onPress: () => {},
                        inputPlaceholder: 'Tap to record or upload audio',
                        placeHolderSubText:
                            'Maximum recording length: 2 minutes',
                        buttonText: 'Upload Audio',
                    }}
                />
            </View>
            <Button
                {...{
                    title: 'Submit',
                    onPress: () => {},
                    loading: false,
                    disabled: false,
                }}
            />
        </>
    );
};

export default AttachmentForm;
