/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ForgetBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';
import useForgotViewModel from '../../../viewmodels/auth-viewmodels/useForgotViewModel';

/**Components */
import Button from '../../../components/common/button/Button';
import ActionModal from '../../../components/common/action-modal/ActionModal';
import OtpScreen from '../otp-screen';

/*Main export*/
const ForgotForm: React.FC = () => {
    /**
     * Screen business logic from ForgotPasswordViewModel
     */
    const {
        control, // react-hook-form control
        handleSubmit, // form submit handler
        onSubmit, // forgot password submit function
        isPending, // API loading state
        otpModal,
        setOtpModal,
        onModalClose,
    } = useForgotViewModel();

    return (
        <View>
            {ForgetBuilder(control).map((item, index) => {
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
                        setOtpModal,
                        isForgotPassword: true,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default ForgotForm;
