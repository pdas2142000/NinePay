/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import*/
import { WorkInProgressStyles as styles } from './styles';
import LottieView from 'lottie-react-native';

/** Components */
import AnimateView from '../animate-view/AnimateView';
import Button from '../button/Button';
import { useAuth } from '../../context/auth-context/AuthContext';

/**Main export */
const WorkInProgress: React.FC = () => {
    const { logout } = useAuth();
    return (
        <View style={styles.np_container}>
            {/* Animation Box */}
            <AnimateView
                delay={0}
                translateY={-40} // start 60px below
                scale={1.1}
                initialScale={0.85}
                duration={700}
            >
                <View style={styles.np_animation_box}>
                    <LottieView
                        source={require('../../assets/animation/work_in_progress.json')}
                        autoPlay
                        loop
                        style={styles.np_animation}
                    />
                </View>
            </AnimateView>

            {/* Text */}
            <AnimateView delay={300} translateY={40} duration={700}>
                <Text style={styles.np_text}>
                    We’re currently improving this screen to bring you a better
                    experience. It will be {'\n'} available shortly 🚧
                </Text>
            </AnimateView>
            <AnimateView
                delay={600}
                translateY={40}
                duration={700}
                style={styles.np_button_container}
            >
                <Button
                    {...{
                        title: 'Logout',
                        onPress: () => logout(),
                        loading: false,
                        disabled: false,
                    }}
                />
            </AnimateView>
        </View>
    );
};

export default WorkInProgress;
