export interface OtpScreenProps {
    phoneNumber?: string;
    setOtpModal: React.Dispatch<React.SetStateAction<boolean>>;
    isFourcedPassword?: boolean;
    loginData?: {
        session: string;
        username: string;
        password: string;
    } | null;
}

export interface OtpFormValues {
    otp: string;
}
