export interface OtpScreenProps {
    setOtpModal: React.Dispatch<React.SetStateAction<boolean>>;
    isFourcedPassword?: boolean;
    isForgotPassword?: boolean;
}

export interface OtpFormValues {
    otp: string;
}
