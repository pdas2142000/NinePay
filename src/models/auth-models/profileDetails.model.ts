import { Control } from 'react-hook-form';
import { KeyboardTypeOptions } from 'react-native';

/**
 * Profile details props
 */
export interface ProfileDetailsProps {
    nextStep: () => void;
    setStep: (step: number) => void;
}

/**
 * Profile details form values
 */
export interface ProfileDetailsFormValues {
    fullname: string;
    email: string;
    phone: string;
    district: string;
    state: string;
    role: string;
    pincode: string;
    full_address: string;
    pan_number: string;
    aadhaar_number: string;
    gstin?: any;
}

export type UserProfileResponse = {
    userId: string;
    displayId: string;
    role: string;
    onboardedBy: string;
    fullName: string;
    email: string;
    phone: string;
    panNumber: string;
    gstin: string;
    state: string;
    city: string;
    pincode: string;
    kycStatus: string;
    activePackageId: string;
    createdAt: string;
    updatedAt: string;
    registrationStatus: string;
    declarationAccepted: boolean;
    fullAddress: string;
    aadharNumber: string;
    kycId: string;
    active: boolean;
};

interface BaseField {
    name: keyof ProfileDetailsFormValues;
    control: Control<ProfileDetailsFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    isImage?: boolean;
    photo?: any;
}

interface TextField extends BaseField {
    type: 'text';
}

interface DropdownField extends BaseField {
    type: 'dropdown';
    options: any;
}

interface IsDesabled extends BaseField {
    isDisabled?: boolean;
}
interface keyboard extends BaseField {
    keyboardType?: KeyboardTypeOptions;
}

interface length extends BaseField {
    length?: number;
}

export type ProfileDetailsBuilderItem =
    | TextField
    | DropdownField
    | IsDesabled
    | keyboard
    | length;
