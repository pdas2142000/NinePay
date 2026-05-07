import { View } from 'react-native';
import React from 'react';
import { Control } from 'react-hook-form';
import { RegisterScreenStyles as styles } from './styles';
import { FileUploadForm } from '../../../components/forms/fields';
import { UploadDocument } from '../../../components/forms/core';

interface UploadDocumentFormProps {
    control: Control<any>;
}

const UploadDocumentForm: React.FC<UploadDocumentFormProps> = ({ control }) => {
    return (
        <View
            style={[styles.np_form_content, styles.np_upload_document_wraper]}
        >
            {UploadDocument(control).map((item, index) => {
                if (item.type === 'file') {
                    return <FileUploadForm key={index} {...item} />;
                }
            })}
        </View>
    );
};

export default UploadDocumentForm;
