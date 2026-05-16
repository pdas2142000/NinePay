export interface OtpScreenProps {
    phoneNumber?: string;
    setOtpModal: React.Dispatch<React.SetStateAction<boolean>>;
    isFourcedPassword?: boolean;
}

export interface OtpFormValues {
    otp: string;
}