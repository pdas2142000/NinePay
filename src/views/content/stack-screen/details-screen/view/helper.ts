import { formatText } from '../../../../../utils';
import UserIcon from '@svgs/user.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';
import EmailIcon from '@svgs/register/email.svg';
import UserShopOutline from '@svgs/user_shop_outline.svg';
import ShopRegistration from '@svgs/user-id.svg';
import StatusBadge from '@svgs/status_badge.svg';
import { ImageSourcePropType } from 'react-native';

export type UserResponseData = {
    fullName: string;
    phone: string;
    email: string;
    businessDetails: {
        businessName?: string;
        businessRegistrationNumber?: string;
    };
    submissionStatus: string;
};

interface UserInfoType {
    id: number;
    value: string;
    icon: any;
}

export const userInfo = (
    data: UserResponseData,
    type?: string,
): UserInfoType[] => [
    {
        id: 1,
        value:
            type === 'shop'
                ? formatText(data?.businessDetails?.businessName) || 'N/A'
                : formatText(data?.fullName) || 'N/A',
        icon: type === 'shop' ? UserShopOutline : UserIcon,
    },
    {
        id: 2,
        value:
            type === 'shop'
                ? formatText(
                      data?.businessDetails?.businessRegistrationNumber,
                  ) || 'N/A'
                : data?.phone ?? 'N/A',
        icon: type === 'shop' ? ShopRegistration : PhoneCallIcon,
    },
    {
        id: 3,
        value:
            type === 'shop'
                ? formatText(data?.submissionStatus)
                : data?.email ?? 'N/A',
        icon: type === 'shop' ? StatusBadge : EmailIcon,
    },
];

export interface DocumentDataType {
    lable: string;
    image: ImageSourcePropType;
    reviewImage: ImageSourcePropType;
    documentId?: string;
}

export type UploadDocumentType = {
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
