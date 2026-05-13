/**React Imports */
import { ImageSourcePropType } from 'react-native';

/*Icons*/
import UserIcon from '@svgs/user.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';
import EmailIcon from '@svgs/register/email.svg';

interface RoleType {
    id: string;
    value: string;
}
export const Role: RoleType[] = [
    { id: 'DISTRIBUTOR', value: 'Distributor' },
    { id: 'RETAILER', value: 'Retailer' },
];

export interface DocumentDataType {
    lable: string;
    image: ImageSourcePropType;
    reviewImage: ImageSourcePropType;
    documentId?: string;
}

type UploadDocumentType = {
    fileName: string;
    documentId: string;
    documentType: string;
};

export const DocumentData = (
    documentData: UploadDocumentType[],
): DocumentDataType[] => [
    {
        lable: 'aadhar front',
        image: require('@images/aadhaar.png'),
        reviewImage: require('@images/aadhaar_front.png'),
        documentId:
            documentData.find((item) => item.documentType === 'AADHAAR_FRONT')
                ?.documentId ?? '',
    },
    {
        lable: 'aadhar back',
        image: require('@images/aadhaar.png'),
        reviewImage: require('@images/aadhaar_back.png'),
        documentId:
            documentData.find((item) => item.documentType === 'AADHAAR_BACK')
                ?.documentId ?? '',
    },
    {
        lable: 'pan card',
        image: require('@images/pan.png'),
        reviewImage: require('@images/pancard.png'),
        documentId:
            documentData.find((item) => item.documentType === 'PAN_CARD')
                ?.documentId ?? '',
    },
    {
        lable: 'signature',
        image: require('@images/signature_info.png'),
        reviewImage: require('@images/signature.png'),
        documentId:
            documentData.find((item) => item.documentType === 'SIGNATURE')
                ?.documentId ?? '',
    },
    {
        lable: 'profile photo',
        image: require('@images/user.png'),
        reviewImage: require('@images/user.png'),
        documentId:
            documentData.find((item) => item.documentType === 'SELFIE')
                ?.documentId ?? '',
    },
];

interface UserInfoType {
    id: number;
    value: string;
    icon: any;
}

export type UserResponseData = {
    fullName: string;
    phone: string;
    email: string;
};
export const userInfo = (data: UserResponseData): UserInfoType[] => [
    {
        id: 1,
        value: data?.fullName ?? 'N/A',
        icon: UserIcon,
    },
    {
        id: 2,
        value: data?.phone ?? 'N/A',
        icon: PhoneCallIcon,
    },
    {
        id: 3,
        value: data?.email ?? 'N/A',
        icon: EmailIcon,
    },
];

export const documentTypeMap: Record<string, string> = {
    aadhaar_front: 'AADHAAR_FRONT',
    aadhaar_back: 'AADHAAR_BACK',
    pan_card: 'PAN_CARD',
    profile_picture: 'SELFIE',
    signature: 'SIGNATURE',
};
