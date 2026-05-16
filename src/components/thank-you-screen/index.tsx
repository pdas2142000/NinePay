/**React Imports */
import { View, Text } from 'react-native';
import React, { useCallback } from 'react';

/**Local Import*/
import { ThankYouScreenStyles as styles } from './styles';

/** Liabary */
import { useNavigation } from '@react-navigation/native';
import LottieView from 'lottie-react-native';

/** Components */
import Button from '../button/Button';

/**Types */
interface ThankYouScreenProps {
    route: {
        params: {
            title: string;
            subtext: string;
        };
    };
}

/*Main Export*/
const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ route }) => {
    const Navigation = useNavigation<any>();
    const { title, subtext } = route.params || {};

    const onNavigationScreen = useCallback(() => {
        Navigation.replace('LoginScreen');
    }, [Navigation]);

    return (
        <View style={styles.np_container}>
            <View style={styles.np_content}>
                <View style={styles.np_anim_box}>
                    <LottieView
                        source={require('../../assets/animation/check.json')}
                        autoPlay
                        loop
                        style={styles.np_animation}
                    />
                </View>
                <View style={styles.np_text_box}>
                    <Text style={styles.np_text}>🎉 {title}</Text>
                    <Text style={styles.np_sub_text}>{subtext}</Text>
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
