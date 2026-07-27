import { View, Text } from 'react-native';
import React from 'react';
import { VerifyOTPScreenStyles as styles } from './styles';
import useVerifyOtpViewModel from '../../viewmodel/useVerifyOtpViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { InputForm } from '@formsField/index';
import { OtpBuilder } from '@formsCore/form-builders';
import Button from '@comp/button/Button';
import StatusButton from '@comp/status-button/StatusButton';
import { goBack } from '../../../../../navigation/navigationService';
import { colors } from '../../../../../theme';

const VerifyOtpScreen: React.FC = () => {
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
    } = useVerifyOtpViewModel();

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
                contentStyle: styles.np_container,
                navBackType: 'VERIFY_OTP',
            }}
        >
            <View style={styles.np_container_wrapper}>
                <View style={styles.np_content_header}>
                    <Text style={styles.np_header_text}>{headerText}</Text>
                    <Text style={styles.np_sub_header_text}>{subtext}</Text>
                </View>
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
        </ContentLayout>
    );
};

export default VerifyOtpScreen;
