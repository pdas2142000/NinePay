export interface LoginFormValues {
    userId: string;
    password: string;
}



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



export interface OtpFormValues {
    otp: string;
}

