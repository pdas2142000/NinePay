/**React Imports */
import React from 'react';
import { View } from 'react-native';

/*Local Import*/
import ActionModal from '@comp/action-modal';
import { ChangePasswordBuilder } from '../builder/change-password.builder';
import useChangePasswordViewModel from '../viewmodel/useChangePasswordViewModel';
import { ChangePasswordFormProps } from '../model/changePassword.model';

/**Components */
import OtpScreen from '../../otp-screen/view';
import Button from '@comp/button';
import { InputForm } from '@formFields';
import NoticeCard from '@comp/notice-card';
import ShieldIcon from '@svgs/shield-check.svg';
import { colors, IconProps } from '@theme';
import { ChangePasswordFormStyles as styles } from './styles';

/*Main export*/
const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
    isFourcedPassword,
}) => {
    const {
        control, // react-hook-form control
        handleSubmit, // form submit handler
        onSubmit, // change password submit function
        otpModal, // OTP modal visibility state
        setOtpModal, // update OTP modal state
        onModalClose, // close OTP modal handler
        isPending,
    } = useChangePasswordViewModel({
        isFourcedPassword, // flag indicating forced password change flow
    });

    return (
        <View style={styles.np_content}>
            <NoticeCard
                title="Create a strong password"
                description="Use a unique password and avoid sharing it with anyone."
                icon={
                    <ShieldIcon {...IconProps(17)} fill={colors.np_primary} />
                }
            />
            <View style={styles.np_form_card}>
                {ChangePasswordBuilder(control).map((item, index) => {
                    if (item.type === 'password') {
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
            </View>
            <ActionModal
                {...{
                    isModalVisible: otpModal,
                    setIsModalVisible: setOtpModal,
                    header: 'Verify OTP',
                    onCloseModal: onModalClose,
                    isModalCenter: false,
                    isShowCloseButton: false,
                }}
            >
                <OtpScreen
                    {...{
                        otpModal,
                        isFourcedPassword,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default ChangePasswordForm;
