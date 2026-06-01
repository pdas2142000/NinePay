/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';

/*Local Import*/
import { LoginScreenStyles as styles } from './styles';
import { InputForm } from '../../../components/forms/fields';
import { LoginBuilder } from '../../../components/forms/core';
import useLoginViewModel from '../../../viewmodels/auth-viewmodels/useLoginViewModel';

/**Components */
import Button from '../../../components/common/button/Button';
import ActionModal from '../../../components/common/action-modal/ActionModal';
import OtpScreen from '../otp-screen';
import AnimateView from '../../../components/common/animate-view/AnimateView';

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

            <AnimateView delay={550} initialScale={0.9}>
                <Button
                    {...{
                        title: 'Login',
                        onPress: handleSubmit(onSubmit),
                        loading: isPending,
                        disabled: isPending,
                    }}
                />
            </AnimateView>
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
                        setOtpModal,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default LoginForm;
