/**React Imports */
import React from 'react';
import { View } from 'react-native';

/*Local Import*/
import ActionModal from '@comp/action-modal/ActionModal';
import { ChangePasswordBuilder } from '@formsCore/form-builders';
import useChangePasswordViewModel from '@viewmodels/auth-viewmodels/useChangePasswordViewModel';
import { ChangePasswordFormProps } from '@models/auth-models/changePassword.model';

/**Components */
import OtpScreen from '../otp-screen';
import Button from '@comp/button/Button';
import { InputForm } from '@formsField/input-form/InputForm';

/*Main export*/
const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({isFourcedPassword,}) => {
  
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
