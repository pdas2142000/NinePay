/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import { InputForm } from '../../../components/forms/fields';
import { colors, IconProps, ms } from '../../../theme';
import { LoginBuilder } from '../../../components/forms/core';
import useLoginViewModel from '../../../viewmodels/auth-viewmodels/useLoginViewModel';

/** Icons */
import CheckIcon from '@svgs/check.svg';

/**Components */
import Button from '../../../components/button/Button';
import ActionModal from '../../../components/action-modal/ActionModal';
import OtpContent from '../../../components/modal-content/otp-content/OtpContent';

/*Main export*/
const LoginForm: React.FC = () => {
    /**
     * Screen business logic from LoginViewModel
     */
    const {
        control, // react-hook-form control
        remember, // remember me checkbox state
        otpModal, // OTP modal visibility state
        phoneNumber, // entered phone number
        isFourcedPassword, // forced password change flag
        setRemember, // update remember me state
        setOtpModal, // update OTP modal state
        handleSubmit, // form submit handler
        onSubmit, // login submit function
        navigateForgot, // navigate to forgot password screen
        onModalClose, // close OTP modal handler
    } = useLoginViewModel();

    return (
        <View style={styles.np_form_content}>
            {LoginBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <View style={styles.np_row}>
                <TouchableOpacity
                    style={styles.np_remember_container}
                    onPress={() => setRemember(!remember)}
                    activeOpacity={0.8}
                >
                    <View
                        style={[
                            styles.np_checkbox,
                            {
                                borderColor: remember
                                    ? colors.np_primary
                                    : colors.np_gray,
                            },
                        ]}
                    >
                        {remember && (
                            <CheckIcon
                                {...IconProps(ms(12))}
                                fill={colors.np_primary}
                            />
                        )}
                    </View>
                    <Text style={styles.np_remember_text}>Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={navigateForgot}>
                    <Text style={styles.np_forgot_text}>Forgot password?</Text>
                </TouchableOpacity>
            </View>
            <Button
                {...{
                    title: 'Login',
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
                        isFourcedPassword,
                        setOtpModal,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default LoginForm;
