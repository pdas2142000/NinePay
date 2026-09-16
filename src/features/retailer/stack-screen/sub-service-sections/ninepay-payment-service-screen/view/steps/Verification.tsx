import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import OtpIcon from '@svgs/otp.svg';
import ShieldIcon from '@svgs/shield-check.svg';
import LockIcon from '@svgs/lock.svg';
import { colors, IconProps } from '@theme';
import Button from '@comp/button';
import useVerificationViewModel from '../../viewmodel/useVerificationViewModel';
import { NinepayPaymentServiceScreenStyles as styles } from '../styles';
import { VerificationStyles as otpStyles } from './verification.styles';

const Verification: React.FC = () => {
    const { otp, onChangeOtp, canVerify, onVerify, isVerifying } =
        useVerificationViewModel();
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.np_employee_section}>
            <View style={otpStyles.card}>
                <View style={otpStyles.hero}>
                    <View style={otpStyles.iconHalo}>
                        <View style={otpStyles.iconCircle}>
                            <OtpIcon
                                {...IconProps(40)}
                                fill={colors.np_primary}
                            />
                        </View>
                        <View style={otpStyles.shieldBadge}>
                            <ShieldIcon
                                {...IconProps(18)}
                                fill={colors.np_white}
                            />
                        </View>
                    </View>
                    <Text style={otpStyles.title}>
                        Verify your collected amount
                    </Text>
                    <Text style={otpStyles.description}>
                        Enter the 6-digit verification code to confirm your
                        collected amount.
                    </Text>
                </View>
                <View style={otpStyles.labelRow}>
                    <Text style={otpStyles.label}>Verification code</Text>
                    <Text style={otpStyles.counter}>{otp.length}/6 digits</Text>
                </View>
                <TextInput
                    autoFocus
                    value={otp}
                    onChangeText={onChangeOtp}
                    maxLength={6}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    autoComplete="sms-otp"
                    accessibilityLabel="6-digit verification code"
                    placeholder="— — — — — —"
                    placeholderTextColor={colors.np_primary + '40'}
                    selectionColor={colors.np_primary}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    autoCorrect={false}
                    returnKeyType="done"
                    style={[
                        otpStyles.input,
                        isFocused && otpStyles.inputFocused,
                    ]}
                />
                <Text style={otpStyles.inputHint}>
                    You can type or paste the full code.
                </Text>
                <Button
                    title="Verify OTP"
                    disabled={!canVerify || isVerifying}
                    onPress={onVerify}
                    loading={isVerifying}
                    topMargin={20}
                />
                <View style={otpStyles.securityRow}>
                    <LockIcon {...IconProps(13)} fill={colors.np_primary} />
                    <Text style={otpStyles.securityText}>
                        Keep your verification code private
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default Verification;
