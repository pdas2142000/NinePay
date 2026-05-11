import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import { ThankYouScreenStyles as styles } from './styles';
import Button from '../../../components/button/Button';
import { useNavigation } from '@react-navigation/native';
import LottieView from 'lottie-react-native';

const ThankYouScreen: React.FC = () => {
    const Navigation = useNavigation<any>();

    const onNavigationScreen = useCallback(() => {
        Navigation.navigate('LoginScreen');
    }, [Navigation]);
    return (
        <View style={styles.np_container}>
            <View style={styles.np_content}>
                <View style={styles.np_anim_box}>
                    <LottieView
                        source={require('../../../assets/animation/check.json')}
                        autoPlay
                        loop
                        style={styles.np_animation}
                    />
                </View>
                <View style={styles.np_text_box}>
                    <Text style={styles.np_text}>
                        🎉 Registration Successful
                    </Text>
                    <Text style={styles.np_sub_text}>
                        Your account has been created successfully. A temporary
                        password has been sent to your registered email address.
                    </Text>
                </View>
            </View>
            <Button
                {...{
                    title: 'Go to Login',
                    onPress: onNavigationScreen,
                    loading: false,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default ThankYouScreen;
