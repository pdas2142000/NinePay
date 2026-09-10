/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { LoginBuilder } from '../builder/login.builder';
import { InputForm } from '@formFields';
import { navigate } from '@navigation/navigationService';
import useLoginViewModel from '../viewmodel/useLoginViewModel';

/**Components */
import Button from '@comp/button';
import OtpScreen from '@features/auth/otp-screen/view';
import ActionModal from '@comp/action-modal';

/**Styles */
import { LoginScreenStyles as styles } from './styles';

/*Main export*/
const LoginForm: React.FC = () => {
    /**Screen business logic from LoginViewModel*/
    const {
        control, // react-hook-form control
        receivedOtp,
        otpModal, // OTP modal visibility state
        isFourcedPassword, // forced password change flag
        setOtpModal, // update OTP modal state
        handleSubmit, // form submit handler
        onSubmit, // login submit function
        navigateForgot, // navigate to forgot password screen
        onModalClose, // close OTP modal handler
        isPending, // login mutation loading state
    } = useLoginViewModel();

    return (
        <View style={styles.np_login_content}>
            <View style={styles.np_login_card}>
                <View style={styles.np_form_fields}>
                    {LoginBuilder(control).map((item, index) => {
                        if (item.type === 'text' || item.type === 'password') {
                            return <InputForm key={index} {...item} />;
                        }
                    })}
                </View>

                <TouchableOpacity
                    style={styles.np_forget_box}
                    activeOpacity={0.7}
                    onPress={navigateForgot}
                    accessibilityRole="button"
                    accessibilityLabel="Reset forgotten password"
                >
                    <Text style={styles.np_forgot_text}>Forgot Password?</Text>
                </TouchableOpacity>
                <Button
                    {...{
                        title: 'Login',
                        onPress: handleSubmit(onSubmit),
                        loading: isPending,
                        disabled: isPending,
                        topMargin: 12,
                    }}
                />
            </View>
            <View style={styles.np_footer_container}>
                <Text style={styles.np_text}>Need help?</Text>
                <TouchableOpacity
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Contact NinePay support"
                    onPress={() => {
                        navigate('ContactUsScreen');
                    }}
                >
                    <Text style={styles.np_link}>Contact us</Text>
                </TouchableOpacity>
            </View>
            <ActionModal
                {...{
                    isModalVisible: otpModal,
                    setIsModalVisible: (visible: boolean) => visible ? setOtpModal(true) : onModalClose(),
                    header: 'Verify OTP',
                    onCloseModal: onModalClose,
                    isModalCenter: false,
                    isShowCloseButton: false,
                }}
            >
                {otpModal && <OtpScreen
                    {...{
                        isFourcedPassword,
                        receivedOtp,
                        externalSmsConsent: true,
                        isOtpLoading: isPending,
                    }}
                />}
            </ActionModal>
        </View>
    );
};

export default LoginForm;
