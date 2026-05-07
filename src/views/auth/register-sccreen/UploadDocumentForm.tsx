import { View, Text } from 'react-native';
import React from 'react';
import { Control } from 'react-hook-form';
import FileUploadForm from '../../../components/forms/fields/file-upload-form/FileUploadForm';

interface UploadDocumentFormProps {
    control: Control<any>;
}

const UploadDocumentForm: React.FC<UploadDocumentFormProps> = ({ control }) => {
    return (
        <View>
            <FileUploadForm
                {...{
                    name: 'aadhaar_front',
                    parent: 'Documents',
                    control: control,
                }}
            />
        </View>
    );
};

export default UploadDocumentForm;
