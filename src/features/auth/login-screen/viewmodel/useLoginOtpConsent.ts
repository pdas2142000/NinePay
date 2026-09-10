import { useCallback, useEffect, useRef, useState } from 'react';
import { retrieveVerificationCode, startSmsHandling } from '@eabdullazyanov/react-native-sms-user-consent';

/** Owns login SMS consent independently of the OTP modal's mount time. */
const useLoginOtpConsent = () => {
    const [receivedOtp, setReceivedOtp] = useState('');
    const stopRef = useRef<(() => void) | undefined>(undefined);
    const active = useRef(false);
    const stopConsent = useCallback(() => {
        active.current = false;
        stopRef.current?.();
        stopRef.current = undefined;
    }, []);
    const startConsent = useCallback(() => {
        setReceivedOtp('');
        // Keep one listener through login and resend; avoid competing native listeners.
        if (active.current) return;
        active.current = true;
        try {
            stopRef.current = startSmsHandling((event) => {
                if (!active.current) return;
                const code = retrieveVerificationCode((event?.sms ?? '').replace(/\s/g, ''), 6);
                if (code) setReceivedOtp(code);
            });
        } catch {
            active.current = false;
            // Manual OTP entry remains available if SMS consent cannot start.
        }
    }, []);
    useEffect(() => stopConsent, [stopConsent]);
    return { receivedOtp, startConsent, stopConsent };
};

export default useLoginOtpConsent;
