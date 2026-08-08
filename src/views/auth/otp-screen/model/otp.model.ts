/**-----------------------------------Type----------------------------------- */
export interface OtpScreenProps {
    isFourcedPassword?: boolean;
    isForgotPassword?: boolean;
    isOtpLoading?: boolean;
}

export interface OtpFormValues {
    otp: string;
}

export type RegisterDeviceRequest = {
    userId: string;
    userType: string;
    fcmToken: string;
    platform: 'ANDROID' | 'IOS';
    deviceId: string;
    appVersion: string;
};
