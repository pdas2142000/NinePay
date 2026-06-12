/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import UploadsFileds from './UploadsFileds';
import { navigate } from '../../../../navigation/navigationService';

/**Liabary */
import { useForm } from 'react-hook-form';

/**Components */
import Button from '@comp/button/Button';
import { HelpCenterAttachementBuilder } from '../../../../components/forms/core/form-builders/helpCenterBuilder';
import DocumentUpload from '../../../../components/forms/fields/document-upload/DocumentUpload';

/** Main Export */
const AttachmentForm: React.FC = () => {
    const { control, handleSubmit, watch, setValue, setError, clearErrors } =
        useForm();
    const onSubmit = handleSubmit(() => {
        console.log('data');
        clearErrors(['photo', 'video', 'audio']);
    });

    const validateAttachments = () => {
        const fields = ['photo', 'video', 'audio'];

        let isValid = true;

        fields.forEach((field) => {
            const value = watch(field);

            if (value && !value?.uploaded) {
                setError(field as any, {
                    type: 'manual',
                    message: 'Please upload the selected file',
                });

                isValid = false;
            } else {
                clearErrors(field as any);
            }
        });

        return isValid;
    };

    const onNext = () => {
        const valid = validateAttachments();

        if (valid) {
            navigate('ThankYouScreen', {
                title: 'Request Submitted',
                subtext:
                    'Your request ID is 1234567890. We’ll review it shortly. Need help? Visit the Help Center to raise a support ticket.',
                isHome: true,
            });
        }
    };
    return (
        <>
            <View style={[styles.np_form_container, styles.np_atachment_box]}>
                {HelpCenterAttachementBuilder(control).map((item, index) => {
                    const HeaderIcon = item?.headerIcon;
                    const HeaderIconSize = item?.headerIconSize;
                    const fieldValue = watch(item.name);
                    const selectedValue = {
                        fieldValue,
                        fieldName: item?.name,
                    };

                    if (item.type === 'file' || item.type === 'recoding') {
                        return (
                            <UploadsFileds
                                key={index}
                                {...{
                                    headerTitle: item?.header,
                                    headerSubText: item?.subHeader,
                                    onPress: onSubmit,
                                    buttonText: 'Upload',
                                    HeaderIcon,
                                    HeaderIconSize,
                                    showViewButton: !!fieldValue,
                                    fieldValue: selectedValue,
                                    onClear: () => {
                                        setValue(item.name, null);
                                        clearErrors(item.name);
                                    },
                                    showActionButtons: !!fieldValue,
                                }}
                            >
                                <DocumentUpload {...item} />
                            </UploadsFileds>
                        );
                    }
                })}
            </View>
            <Button
                {...{
                    title: 'Next',
                    onPress: onNext,
                    loading: false,
                    disabled: false,
                }}
            />
        </>
    );
};

export default AttachmentForm;
