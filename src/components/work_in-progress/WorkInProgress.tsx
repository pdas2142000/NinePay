import { View, Text } from 'react-native';
import React from 'react';
import { WorkInProgressStyles as styles } from './styles';
import LottieView from 'lottie-react-native';

const WorkInProgress: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <View style={styles.np_animation_box}>
                <LottieView
                    source={require('../../assets/animation/work_in_progress.json')}
                    autoPlay
                    loop
                    style={styles.np_animation}
                />
            </View>
            <Text style={styles.np_text}>
                We’re currently improving this screen to bring you a better
                experience.It will be {'\n'} available shortly 🚧
            </Text>
        </View>
    );
};

export default WorkInProgress;
