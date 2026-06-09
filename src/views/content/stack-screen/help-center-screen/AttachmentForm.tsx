/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import UploadsFileds from './UploadsFileds';

/**Components */
import Button from '../../../../components/common/button/Button';
import { HelpCenterAttachementBuilder } from '../../../../components/forms/core/form-builders/helpCenterBuilder';
import { useForm } from 'react-hook-form';
import DocumentUpload from '../../../../components/forms/fields/document-upload/DocumentUpload';

/** Main Export */
const AttachmentForm: React.FC = () => {
    const { control, handleSubmit, watch } = useForm();
    const onSubmit = handleSubmit(() => {
        console.log('data');
    });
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
