/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import { InputForm } from '@formsField/input-form/InputForm';
import { LoginBuilder } from '@formsCore/form-builders';
import useLoginViewModel from '@viewmodels/auth-viewmodels/useLoginViewModel';

/**Components */
import Button from '@comp/button/Button';
import ActionModal from '@comp/action-modal/ActionModal';
import OtpScreen from '@screens/auth/otp-screen';
import { navigate } from '../../../navigation/navigationService';

/*Main export*/
const LoginForm: React.FC = () => {
    /**
     * Screen business logic from LoginViewModel
     */
    const {
        control, // react-hook-form control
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
        <View>
            {LoginBuilder(control).map((item, index) => {
                if (item.type === 'text' || item.type === 'password') {
                    return <InputForm key={index} {...item} />;
                }
            })}

            <TouchableOpacity
                style={styles.np_forget_box}
                onPress={navigateForgot}
            >
                <Text style={styles.np_forgot_text}>Forgot password?</Text>
            </TouchableOpacity>
            <Button
                {...{
                    title: 'Login',
                    onPress: handleSubmit(onSubmit),
                    loading: isPending,
                    disabled: isPending,
                }}
            />
            <View style={styles.np_footer_container}>
                <Text style={styles.np_text}>Need help?</Text>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                        navigate('ContactUsScreen');
                    }}
                >
                    <Text style={styles.np_link}>Contact us.</Text>
                </TouchableOpacity>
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
                        isFourcedPassword,
                        isOtpLoading: isPending,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default LoginForm;
