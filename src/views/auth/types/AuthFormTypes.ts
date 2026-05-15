export interface LoginFormValues {
    userId: string;
    password: string;
}
export interface ForgetFormValues {
    userId: string;
}
export type ForgotPayload = {
    usernameOrMobile: string;
};

export type SetNewPasswordPayload = {
    usernameOrMobile: string;
    newPassword: string;
    otp: string;
};
export interface RegisterFormValues {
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

export interface ChangePasswordFormValues {
    password: string;
    confirm_password: string;
}

export interface OtpFormValues {
    otp: string;
}

export interface SetNewPassword {
    password: string;
    confirm_password: string;
    otp: string;
}
