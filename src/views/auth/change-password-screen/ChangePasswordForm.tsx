/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ChangePasswordBuilder } from '../../../components/forms/core';
import useChangePasswordViewModel from '../../../viewmodels/auth-viewmodels/useChangePasswordViewModel';
import { ChangePasswordFormProps } from '../../../models/auth-models/changePassword.model';

/**Components */
import { InputForm } from '../../../components/forms/fields';
import Button from '../../../components/common/button/Button';
import ActionModal from '../../../components/common/action-modal/ActionModal';
import OtpScreen from '../otp-screen';

/*Main export*/
const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
    phoneNumber,
    isFourcedPassword,
    session,
    username,
}) => {
    /**
     * Screen business logic from ChangePasswordViewModel
     */
    const {
        control, // react-hook-form control
        handleSubmit, // form submit handler
        onSubmit, // change password submit function
        otpModal, // OTP modal visibility state
        setOtpModal, // update OTP modal state
        onModalClose, // close OTP modal handler
        isPending,
    } = useChangePasswordViewModel({
        phoneNumber,
        isFourcedPassword, // flag indicating forced password change flow
        session,
        username,
    });

    return (
        <View>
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
                }}
            />
            <ActionModal
                {...{
                    isModalVisible: otpModal,
                    setIsModalVisible: setOtpModal,
                    header: 'Verifay OTP',
                    onCloseModal: onModalClose,
                    isModalCenter: false,
                    isShowCloseButton: false,
                }}
            >
                <OtpScreen
                    {...{
                        phoneNumber,
                        setOtpModal,
                        isFourcedPassword,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default ChangePasswordForm;
