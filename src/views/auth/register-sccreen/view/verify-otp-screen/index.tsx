/**React Imports */
import React from 'react';
import { View, Text } from 'react-native';

/**Local Import */
import { OtpBuilder } from '@formsCore/form-builders';
import { goBack } from '../../../../../navigation/navigationService';
import useVerifyOtpViewModel from '../../viewmodel/useVerifyOtpViewModel';

/**Components */
import Button from '@comp/button/Button';
import { InputForm } from '@formsField/index';
import StatusButton from '@comp/status-button/StatusButton';
import ContentLayout from '@layout/content-layout/ContentLayout';

/**Styles */
import { colors } from '../../../../../theme';
import { VerifyOTPScreenStyles as styles } from './styles';

/** Main Export */
const VerifyOtpScreen: React.FC = () => {

    const { onScroll, scrollRef, scrollY, headerText, subtext, otpControl, onSubmit, submitLoader, type, } =
        useVerifyOtpViewModel();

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