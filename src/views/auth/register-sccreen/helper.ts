/*Icons*/
import UserIcon from '@svgs/user.svg';
import PhoneCallIcon from '@svgs/register/phone-call.svg';
import EmailIcon from '@svgs/register/email.svg';
import UserShopOutline from '@svgs/user_shop_outline.svg';
import ShopRegistration from '@svgs/user-id.svg';
import StatusBadge from '@svgs/status_badge.svg';

/*Types*/
import {
    DocumentDataType,
    UploadDocumentType,
} from '../../../models/auth-models/documentReview.model';
import { formatText } from '../../../utils/formatText';

interface RoleType {
    id: string;
    value: string;
}
export const Role: RoleType[] = [
    { id: 'DISTRIBUTOR', value: 'Distributor' },
    { id: 'RETAILER', value: 'Retailer' },
];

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
    businessDetails: {
        businessName?: string;
        businessRegistrationNumber?: string;
    };
    submissionStatus: string;
};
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

export const documentTypeMap: Record<string, string> = {
    aadhaar_front: 'AADHAAR_FRONT',
    aadhaar_back: 'AADHAAR_BACK',
    pan_card: 'PAN_CARD',
    profile_picture: 'SELFIE',
    signature: 'SIGNATURE',
};
