/**React Imports */
import { ImageSourcePropType } from 'react-native';

/**Local Import */
import { formatText } from '@utils';

/**Icons */
import UserIcon from '@svgs/user.svg';
import EmailIcon from '@svgs/register/email.svg';
import ShopRegistration from '@svgs/user-id.svg';
import StatusBadge from '@svgs/status-badge.svg';
import UserShopOutline from '@svgs/user-shop-outline.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';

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
    label: string;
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
            label: 'aadhaar front',
            image: require('@images/aadhaar.png'),
            reviewImage: require('@images/aadhaar-front.png'),
            documentId:
                documentData.find((item) => item.documentType === 'AADHAAR_FRONT')
                    ?.documentId ?? '',
        },
        {
            label: 'aadhaar back',
            image: require('@images/aadhaar.png'),
            reviewImage: require('@images/aadhaar-back.png'),
            documentId:
                documentData.find((item) => item.documentType === 'AADHAAR_BACK')
                    ?.documentId ?? '',
        },
        {
            label: 'pan card',
            image: require('@images/pan.png'),
            reviewImage: require('@images/pan-card.png'),
            documentId:
                documentData.find((item) => item.documentType === 'PAN_CARD')
                    ?.documentId ?? '',
        },
        {
            label: 'signature',
            image: require('@images/signature-info.png'),
            reviewImage: require('@images/signature.png'),
            documentId:
                documentData.find((item) => item.documentType === 'SIGNATURE')
                    ?.documentId ?? '',
        },
        {
            label: 'profile photo',
            image: require('@images/user.png'),
            reviewImage: require('@images/user.png'),
            documentId:
                documentData.find((item) => item.documentType === 'SELFIE')
                    ?.documentId ?? '',
        },
    ];