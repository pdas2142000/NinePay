export interface OtpScreenProps {
    isFourcedPassword?: boolean;
    isForgotPassword?: boolean;
    otpModal?: boolean;
}

export interface OtpFormValues {
    otp: string;
}
