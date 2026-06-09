/**React Imports */
import { View, Text } from 'react-native';
import React, { useCallback } from 'react';

/**Local Import*/
import { ThankYouScreenStyles as styles } from './styles';

/** Liabary */
import LottieView from 'lottie-react-native';

/** Components */
import Button from '../button/Button';
import AnimateView from '../animate-view/AnimateView';
import { replace } from '../../../navigation/navigationService';
import { StackActions, useNavigation } from '@react-navigation/native';

/**Types */
interface ThankYouScreenProps {
    route: {
        params: {
            title: string;
            subtext: string;
            isHome?: boolean;
            screenName?: string;
        };
    };
}

/*Main Export*/
const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ route }) => {
    const { title, subtext, isHome, screenName } = route.params || {};

    const Navigation = useNavigation();

    const onNavigationScreen = useCallback(() => {
        if (isHome) {
            replace('BottomNavigation');
        } else if (screenName === 'WalletScreen') {
            Navigation.dispatch(
                StackActions.replace('BottomNavigation', {
                    screen: 'WalletScreen',
                }),
            );
        } else {
            replace('LoginScreen');
        }
    }, [isHome, screenName, Navigation]);

    const buttonName = isHome
        ? 'Go to Home'
        : screenName === 'WalletScreen'
        ? 'Go to Wallet'
        : 'Go to Login';

    return (
        <View style={styles.np_container}>
            <View style={styles.np_content}>
                <AnimateView delay={100} initialScale={0.7} scale={1}>
                    <View style={styles.np_anim_box}>
                        <LottieView
                            source={require('../../../assets/animation/check.json')}
                            autoPlay
                            loop
                            style={styles.np_animation}
                        />
                    </View>
                </AnimateView>
                <AnimateView delay={300} translateY={25}>
                    <View style={styles.np_text_box}>
                        <Text style={styles.np_text}>🎉 {title}</Text>
                        <Text style={styles.np_sub_text}>{subtext}</Text>
                    </View>
                </AnimateView>
            </View>
            <AnimateView delay={500} initialScale={0.9}>
                <Button
                    {...{
                        title: buttonName,
                        onPress: onNavigationScreen,
                        loading: false,
                        disabled: false,
                    }}
                />
            </AnimateView>
        </View>
    );
};

export default ThankYouScreen;
