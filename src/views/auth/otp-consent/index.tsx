import React, { useEffect, useState } from 'react';
import { View, TextInput, Text } from 'react-native';
import { OtpConsentStyles as styles } from './styles';

import {
    startSmsHandling,
    retrieveVerificationCode,
    addErrorListener,
} from '@eabdullazyanov/react-native-sms-user-consent';

const OtpConsent = () => {
    const [otp, setOtp] = useState('');
    const [status, setStatus] = useState('Waiting for OTP...');

    useEffect(() => {
        /**
         * Start SMS Consent Listener
         */
        const stopListening = startSmsHandling((event) => {
            console.log('SMS EVENT:', event);

            /**
             * Full SMS
             */
            const sms = event?.sms || '';

            if (sms) {
                setStatus('Consent Accepted');

                console.log('FULL SMS:', sms);

                /**
                 * Remove spaces
                 * Example:
                 * 518 386 -> 518386
                 */
                const cleanedSms = sms.replace(/\s/g, '');

                /**
                 * Extract OTP
                 */
                const extractedOtp = retrieveVerificationCode(cleanedSms, 6);

                console.log('EXTRACTED OTP:', extractedOtp);

                if (extractedOtp) {
                    setOtp(extractedOtp);

                    // verifyOtp(extractedOtp)
                }
            }
        });

        /**
         * Error Listener
         */
        const removeErrorListener = addErrorListener((error) => {
            console.log('SMS ERROR:', error);

            if (!error) {
                setStatus('Unknown Error');
                return;
            }

            if ('CONSENT_CANCELED' in error) {
                setStatus('Consent Cancelled');
            } else if ('CONSENT_TIMEOUT' in error) {
                setStatus('Consent Timeout');
            } else if ('NULL_ACTIVITY' in error) {
                setStatus('Null Activity');
            } else if ('NULL_BROADCAST_RECEIVER' in error) {
                setStatus('Receiver Error');
            } else if ('COULD_NOT_HANDLE_BROADCAST' in error) {
                setStatus('Broadcast Error');
            } else {
                setStatus('SMS Error');
            }
        });

        return () => {
            stopListening();
            removeErrorListener();
        };
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.status}>{status}</Text>

            <TextInput
                value={otp}
                onChangeText={setOtp}
                placeholder="Enter OTP"
                keyboardType="number-pad"
                maxLength={6}
                textContentType="oneTimeCode"
                autoComplete="sms-otp"
                style={styles.input}
            />
        </View>
    );
};

export default OtpConsent;
