import { View } from 'react-native';
import React from 'react';
import { Control } from 'react-hook-form';
import { RegisterScreenStyles as styles } from './styles';
import { FileUploadForm } from '../../../components/forms/fields';
import { UploadDocumentBuilder } from '../../../components/forms/core';
import StatusButton from '../../../components/status-button/StatusButton';
import { colors } from '../../../theme';

interface UploadDocumentFormProps {
    control: Control<any>;
}

const UploadDocumentForm: React.FC<UploadDocumentFormProps> = ({ control }) => {
    return (
        <View
            style={[styles.np_form_content, styles.np_upload_document_wraper]}
        >
            {UploadDocumentBuilder(control).map((item, index) => {
                if (item.type === 'file') {
                    return (
                        <FileUploadForm key={index} {...item}>
                            <View style={styles.np_btn_container}>
                                <StatusButton
                                    {...{
                                        onPress: () => {},
                                        Color: item?.isDataUpload
                                            ? colors.np_green + '12'
                                            : colors.np_orange + '12',
                                        textColor: item?.isDataUpload
                                            ? colors.np_green
                                            : colors.np_orange,
                                        text: item?.isDataUpload
                                            ? 'Uploaded'
                                            : 'Upload',
                                        loading: false,
                                    }}
                                />
                            </View>
                        </FileUploadForm>
                    );
                }
            })}
        </View>
    );
};

export default UploadDocumentForm;
