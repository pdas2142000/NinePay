/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ms } from '../../../theme';
import { ChangePasswordBuilder } from '../../../components/forms/core';
import useChangePasswordViewModel from '../../../viewmodels/auth-viewmodels/useChangePasswordViewModel';
import { ChangePasswordFormProps } from '../../../models/auth-models/changePassword.model';

/**Components */
import { InputForm } from '../../../components/forms/fields';
import Button from '../../../components/button/Button';
import ActionModal from '../../../components/action-modal/ActionModal';
import OtpContent from '../../../components/modal-content/otp-content/OtpContent';

/*Main export*/
const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
    phoneNumber,
    isFourcedPassword,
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
    } = useChangePasswordViewModel({
        phoneNumber,
        isFourcedPassword, // flag indicating forced password change flow
    });

    return (
        <View style={{ marginTop: ms(40) }}>
            {ChangePasswordBuilder(control).map((item, index) => {
                if (item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <Button
                {...{
                    title: 'Submit',
                    onPress: handleSubmit(onSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
            <ActionModal
                {...{
                    isModalVisible: otpModal,
                    setIsModalVisible: setOtpModal,
                    header: 'Varifay OTP',
                    onCloseModal: onModalClose,
                    isModalCenter: false,
                }}
            >
                <OtpContent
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
