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

interface DocumentDataType {
    lable: string;
    image: ImageSourcePropType;
    reviewImage: ImageSourcePropType;
}
export const DocumentData: DocumentDataType[] = [
    {
        lable: 'aadhar front',
        image: require('@images/aadhaar.png'),
        reviewImage: require('@images/aadhaar_front.png'),
    },
    {
        lable: 'aadhar back',
        image: require('@images/aadhaar.png'),
        reviewImage: require('@images/aadhaar_back.png'),
    },
    {
        lable: 'pan card',
        image: require('@images/pan.png'),
        reviewImage: require('@images/pancard.png'),
    },
    {
        lable: 'signature',
        image: require('@images/signature_info.png'),
        reviewImage: require('@images/signature.png'),
    },
];

interface UserInfoType {
    id: number;
    value: string;
    icon: any;
}
export const userInfo: UserInfoType[] = [
    {
        id: 1,
        value: 'Amit Singh',
        icon: UserIcon,
    },
    {
        id: 2,
        value: '9123456780',
        icon: PhoneCallIcon,
    },
    {
        id: 3,
        value: 'amit.singh@outlook.com',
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
