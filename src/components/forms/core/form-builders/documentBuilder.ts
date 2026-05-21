import { Control } from 'react-hook-form';
import { ImageProps } from 'react-native';

interface UploadDocumentBuilderItem {
    name: string;
    control: Control<any>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    size?: number;
    type?: string;
    isDataUpload?: boolean;
    previewImage?: ImageProps;
    imageMode?: string;
}


export const UploadDocumentBuilder = (
    control: Control<any>,
): UploadDocumentBuilderItem[] => {
    return [
        {
            name: 'aadhaar_front',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            previewImage: require('@images/aadhaar_front.png'),
            imageMode: 'cover',
        },
        {
            name: 'aadhaar_back',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            isDataUpload: false,
            previewImage: require('@images/aadhaar_back.png'),
            imageMode: 'cover',
        },
        {
            name: 'pan_card',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            previewImage: require('@images/pancard.png'),
            imageMode: 'cover',
            isDataUpload: false,
        },
        {
            name: 'signature',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            previewImage: require('@images/signature.png'),
            imageMode: 'contain',
            isDataUpload: false,
        },
        {
            name: 'profile_picture',
            parent: 'Documents',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            previewImage: require('@images/user.png'),
            imageMode: 'contain',
            isDataUpload: false,
        },
    ];
};
