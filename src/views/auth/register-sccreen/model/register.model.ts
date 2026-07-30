/** React Imports */
import React from 'react';
import { KeyboardTypeOptions } from 'react-native';

/**Liabaries */
import { Control } from 'react-hook-form';

/**-------------------------------------------------Types( Request & Response )------------------------------- */

export const OTP_HELP_POINTS = [
    'Make sure the mobile number you entered is correct',
    'Check your network signal or Wi-Fi connection',
    'SMS delivery may take a few moments — please wait',
    'Entered the wrong number? Tap "Go Back" to re-enter it',
];

interface RoleType {
    id: string;
    value: string;
}
export const Role: RoleType[] = [
    { id: 'RETAILER', value: 'Retailer' },
    { id: 'DISTRIBUTOR', value: 'Distributor' },
];

export interface RegisterRoleFormValues {
    role: string;
}

export interface RegisterBuilderItem {
    name: keyof RegisterRoleFormValues;
    control: Control<RegisterRoleFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    type: string;
    options?: any;
    Icon?: React.ComponentType<any>;
    size?: number;
    required?: boolean;
}

export interface VarificationFormValues {
    email: string;
    phone: string;
    pan_number: string;
    aadhaar_number: string;
}

export interface ProfileDetailsBuilderItem {
    name: keyof VarificationFormValues;
    control: Control<VarificationFormValues>;
    parent?: string;
    label?: boolean;
    placeholder?: boolean;
    Icon?: any;
    size?: number;
    isImage?: boolean;
    photo?: any;
    length?: number;
    keyboardType?: KeyboardTypeOptions;
    type?: string;
    isVeifyBtnShow?: boolean;
    required?: boolean;
}

export type VerificationModelType =
    | 'phone'
    | 'email'
    | 'aadhaar_number'
    | 'pan_number';

export interface mobileType {
    mobile: string;
}
export interface emailType {
    email: string;
}

export interface aadharType {
    aadhaar: string;
}

export interface AadharRequestResponse {
    status: boolean;
    statusCode: number;
    message: string;
    data: AadharRequestData;
}

export interface AadharRequestData {
    status: string;
    ref_id: string;
}

export interface mobileResponse {
    requestId: string;
    status: string;
}

export interface VerifayFiled {
    requestId: string;
    otp: string;
}
export interface VerifayAadharPayload {
    refId: string;
    otp: string;
}
export interface VerifayAadharOtp {
    refId: string;
    otp: string;
}

export interface VerifayPanPayload {
    pan: string;
    name: string;
}

export interface verifayPhoneResponse {
    status: string;
    isPhoneVerified: boolean;
}

export interface verifayEmailResponse {
    status: string;
    isEmailVerified: boolean;
}

export interface AadhaarVerifyOtpResponse {
    status: boolean;
    statusCode: number;
    message: string;
    data: AadhaarVerifyOtpData;
}

export interface AadhaarVerifyOtpData {
    status: string;
    address: string;
    dob: string;
    gender: string;
    name: string;
    ref_id: string;
    care_of: string;
    split_address: AadhaarSplitAddress;
    year_of_birth: string;
    mobile_hash: string;
    photo_link: string;
    share_code: string;
    xml_file: string;
}

export interface AadhaarSplitAddress {
    country: string;
    dist: string;
    house: string;
    landmark: string;
    pincode: string;
    po: string;
    state: string;
    street: string;
    subdist: string;
    vtc: string;
}

export interface PanVerifyResponse {
    status: boolean;
    statusCode: number;
    message: string;
    verificationStatus: string;
    data: PanVerifyData;
}

export interface PanVerifyData {
    pan: string;
    type: string;
    registered_name: string;
    valid: boolean;
    message: string;
    aadhaar_seeding_status: string;
    last_updated_at: string;
    name_pan_card: string;
    pan_status: string;
    aadhaar_seeding_status_desc: string;
}

export type NewUserRegisterPayloadType = {
    role: 'RETAILER' | 'DISTRIBUTOR' | string;
    fullName: string;
    email: string;
    phone: string;
    panNumber: string;
    aadhaarNumber: string;
    state: string;
    city: string;
    pincode: string;
    fullAddress: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    gender: string;
    dateOfBirth: string;
    photoLink: string;
};

export interface TermAndConditionPdfResponse {
    url: string;
}