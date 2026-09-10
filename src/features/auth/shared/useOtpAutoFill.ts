import { useEffect } from 'react';
import { UseFormSetValue } from 'react-hook-form';
import {
    retrieveVerificationCode,
    startSmsHandling,
} from '@eabdullazyanov/react-native-sms-user-consent';
import { OtpFormValues } from '../otp-screen/model/otp.model';

/**
 * Listens for a consented SMS and writes its six-digit code into the OTP form.
 * The listener is removed automatically when the screen using this hook closes.
 */
const useOtpAutoFill = (setValue: UseFormSetValue<OtpFormValues>, enabled = true) => {
    useEffect(() => {
        if (!enabled) return;
        const stopListening = startSmsHandling((event) => {
            const sms = event?.sms ?? '';
            const otp = retrieveVerificationCode(sms.replace(/\s/g, ''), 6);

            if (otp) {
                setValue('otp', otp);
            }
        });

        return stopListening;
    }, [setValue, enabled]);
};

export default useOtpAutoFill;
