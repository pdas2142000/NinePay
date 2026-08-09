import { useMutation } from '@tanstack/react-query';
import { ResendFormValues } from '../../login-screen/model/login.model';
import { RegisterDeviceRequest } from '../model/otp.model';
import { addFcm, otpVerification, resendOtpUser } from './otp.service';

/** Provides the OTP verification mutation. */
export const useOtpVerificationQuery = () => {
    return useMutation({
        mutationFn: (data: unknown) => otpVerification(data),
    });
};

/** Provides the resend-login-OTP mutation. */
export const useResendOTPQuery = () => {
    return useMutation({
        mutationFn: (data: ResendFormValues) => resendOtpUser(data),
    });
};

/** Provides the device-token registration mutation. */
export const useAddFCM = () => {
    return useMutation({
        mutationFn: (data: RegisterDeviceRequest) => addFcm(data),
    });
};
