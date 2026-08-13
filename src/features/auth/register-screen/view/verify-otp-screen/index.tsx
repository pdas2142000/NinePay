/**React Imports */
import React from 'react';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Icons */
import CheckCircleIcon from '@assets/svgs/check-circle.svg';

/**Local Import */
import { OtpBuilder } from '../../../shared/builder/otp.builder';
import { goBack } from '@navigation/navigationService';
import useVerifyOtpViewModel from '../../viewmodel/useVerifyOtpViewModel';

/**Components */
import Button from '@comp/button';
import { InputForm } from '@formFields';
import StatusButton from '@comp/status-button';
import { ContentLayout } from '@layout';
import IntroBanner from '@comp/intro-banner';

/**Styles */
import { colors, IconProps } from '@theme';
import { VerifyOTPScreenStyles as styles } from './styles';

/** Main Export */
const VerifyOtpScreen: React.FC = () => {
    const insets = useSafeAreaInsets();

    const {
        onScroll,
        scrollRef,
        scrollY,
        headerText,
        subtext,
        otpControl,
        onSubmit,
        submitLoader,
        type,
        OTP_HELP_POINTS,
    } = useVerifyOtpViewModel();

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: [
                    styles.np_container,
                    { paddingTop: Math.max(insets.top + 15, 30) },
                ],
                navBackType: 'VERIFY_OTP',
                hideHeader: true,
            }}
        >
            <View style={styles.np_container_wrapper}>
                <IntroBanner
                    title={headerText}
                    description={subtext}
                    icon={
                        <CheckCircleIcon
                            {...IconProps(21)}
                            fill={colors.np_white}
                        />
                    }
                />
                <View style={styles.np_form_wrapper}>
                    {OtpBuilder(otpControl, type).map((item, index) => {
                        if (item.type === 'text') {
                            return <InputForm key={index} {...item} />;
                        }
                    })}
                    <Button
                        {...{
                            title: 'Verify',
                            onPress: onSubmit,
                            loading: submitLoader,
                            disabled: false,
                            topMargin: 12,
                        }}
                    />
                    <StatusButton
                        {...{
                            onPress: () => goBack(),
                            Color: colors.np_primary + '12',
                            textColor: colors.np_text + 'D9',
                            text: 'Go Back',
                        }}
                    />
                </View>
            </View>
            <View style={styles.np_otp_help_card}>
                <Text style={styles.np_otp_help_title}>
                    Didn't receive the OTP?
                </Text>
                <View style={{ gap: 10 }}>
                    {OTP_HELP_POINTS.map((point, index) => (
                        <View key={index} style={styles.np_otp_help_point_row}>
                            <CheckCircleIcon
                                {...IconProps(14)}
                                fill={colors.np_primary}
                            />
                            <Text style={styles.np_otp_help_point_text}>
                                {point}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>
        </ContentLayout>
    );
};

export default VerifyOtpScreen;
