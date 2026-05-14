export interface LoginFormValues {
    userId: string;
    password: string;
}
export interface ForgetFormValues {
    userId: string;
}
export interface RegisterFormValues {
    fullname: string;
    email: string;
    phone: string;
    district: string;
    state: string;
    role: {
        id: string;
        value: string;
    };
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
