/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ChangePasswordBuilder } from '@formsCore/form-builders';
import useChangePasswordViewModel from '@viewmodels/auth-viewmodels/useChangePasswordViewModel';
import { ChangePasswordFormProps } from '@models/auth-models/changePassword.model';
import OtpScreen from '../otp-screen';

/**Components */
import { InputForm } from '@formsField/input-form/InputForm';
import Button from '@comp/button/Button';
import ActionModal from '@comp/action-modal/ActionModal';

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
