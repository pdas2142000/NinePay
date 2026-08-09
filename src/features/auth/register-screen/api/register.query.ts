/** Liabaries */
import { useMutation, useQuery } from '@tanstack/react-query';
import { registerKeys } from './register.key';

/** Local Import */
import {
    NewUserAgreeDeclarationApi,
    NewUserRegisterApi,
    RegisterAadharApi,
    RegisterEmailIdApi,
    RegisterPhoneNumberApi,
    TermAndConditionPdfApi,
    VerifyAadharApi,
    VerifyEmailIdApi,
    VerifyPanApi,
    VerifyPhoneNumberApi,
} from './register.api';
import {
    aadharType,
    emailType,
    mobileType,
    NewUserRegisterPayloadType,
    VerifayAadharOtp,
    VerifayFiled,
    VerifayPanPayload,
} from '../model/register.model';

/**
 * Register Phone Number
 */
export const useMobileNumberRegister = () => {
    return useMutation({
        mutationFn: (data: mobileType) => RegisterPhoneNumberApi(data),
    });
};

/**
 * verifay phone otp
 */
export const useVerifyMobileNumberRegister = () => {
    return useMutation({
        mutationFn: (data: VerifayFiled) => VerifyPhoneNumberApi(data),
    });
};

/**
 * Register Email id
 */
export const useEmailIdRegister = () => {
    return useMutation({
        mutationFn: (data: emailType) => RegisterEmailIdApi(data),
    });
};

/**
 * verifay email otp
 */
export const useVerifyEmailIdRegister = () => {
    return useMutation({
        mutationFn: (data: VerifayFiled) => VerifyEmailIdApi(data),
    });
};

/**
 * Register Aadhar Number
 */
export const useAadharRegister = () => {
    return useMutation({
        mutationFn: (data: aadharType) => RegisterAadharApi(data),
    });
};

/**
 * Register Aadhar Number
 */
export const useAadharOtpVerify = () => {
    return useMutation({
        mutationFn: (data: VerifayAadharOtp) => VerifyAadharApi(data),
    });
};

/**
 * Verify PAN Card
 */
export const usePanVerify = () => {
    return useMutation({
        mutationFn: (data: VerifayPanPayload) => VerifyPanApi(data),
    });
};

/**
 * New user register
 */
export const useNewUserRegister = () => {
    return useMutation({
        mutationFn: (data: NewUserRegisterPayloadType) =>
            NewUserRegisterApi(data),
    });
};

/**
 * New user agree declaration complete
 */
export const useNewUserAgreeDeclaration = () => {
    return useMutation({
        mutationFn: (userId: string | null) =>
            NewUserAgreeDeclarationApi(userId),
    });
};

/**
 * Get term and condition pdf
 */
export const useTermAndConditionPdf = () => {
    return useQuery({
        queryKey: registerKeys.termsAndConditions(),
        queryFn: () => TermAndConditionPdfApi(),
    });
};
