/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { ms } from '../../../theme';
import { ChangePasswordBuilder } from '../../../components/forms/core';
import { InputForm } from '../../../components/forms/fields';

/**Components */
import Button from '../../../components/button/Button';
import ActionModal from '../../../components/action-modal/ActionModal';
import OtpContent from '../../../components/modal-content/otp-content/OtpContent';
import useChangePasswordViewModel from '../../../viewmodels/auth-viewmodels/useChangePasswordViewModel';

interface ChangePasswordFormProps {
    phoneNumber?: string;
    isFourcedPassword?: boolean;
}

/*Main export*/
const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
    phoneNumber,
    isFourcedPassword,
}) => {
    const {
        control,
        handleSubmit,
        onSubmit,
        otpModal,
        setOtpModal,
        onModalClose,
    } = useChangePasswordViewModel({
        phoneNumber,
        isFourcedPassword,
    });

    // useEffect(() => {
    //     setValue('password', 'Pdas@2000');
    //     setValue('confirm_password', 'Pdas@2000');
    // }, [setValue]);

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
