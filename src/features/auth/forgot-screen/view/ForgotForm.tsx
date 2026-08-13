/**React Imports */
import React from 'react';
import { View } from 'react-native';

/*Local Import*/
import { goBack } from '@navigation/navigationService';
import useForgotViewModel from '../viewmodel/useForgotViewModel';

/**Components */
import StatusButton from '@comp/status-button';
import { InputForm } from '@formFields';
import Button from '@comp/button';
import { ForgotBuilder } from '../builder/forgot.builder';
import NoticeCard from '@comp/notice-card';
import ShieldIcon from '@svgs/shield-check.svg';
import { IconProps } from '@theme';
import { ForgotFormStyles as styles } from './styles';

/** Styles */
import { colors } from '@theme';

/*Main export*/
const ForgotForm: React.FC = () => {
    const {
        control, // react-hook-form control
        handleSubmit, // form submit handler
        onSubmit, // forgot password submit function
        isPending, // API loading state
    } = useForgotViewModel();

    return (
        <View style={styles.np_content}>
            <NoticeCard
                title="Secure account recovery"
                description="We'll send a one-time verification code to your registered mobile number."
                icon={
                    <ShieldIcon {...IconProps(17)} fill={colors.np_primary} />
                }
            />
            <View style={styles.np_form_card}>
                {ForgotBuilder(control).map((item, index) => {
                    if (item.type === 'text') {
                        return <InputForm key={index} {...item} />;
                    }
                })}
                <Button
                    {...{
                        title: 'Submit',
                        onPress: handleSubmit(onSubmit),
                        loading: isPending,
                        disabled: isPending,
                        topMargin: 8,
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
    );
};

export default ForgotForm;
