/**React Imports */
import { View, Text, ViewStyle, StyleProp } from 'react-native';
import React from 'react';

/**Components */
import AnimatedLottie from '@comp/animated-lottie';

/**Styles */
import { InternalErrorStyles as styles } from './styles';

interface InternalErrorProps {
    containerStyle?: StyleProp<ViewStyle>;
}

const InternalError: React.FC<InternalErrorProps> = ({ containerStyle }) => {
    return (
        <View style={[styles.np_container, containerStyle]}>
            <View style={styles.np_anim_box}>
                <AnimatedLottie
                    {...{
                        source: require('../../../assets/animations/error.json'),
                    }}
                />
            </View>
            <Text style={styles.np_text}>
                Oops! We couldn't load your information right now. Please
                refresh and try again.
            </Text>
        </View>
    );
};

export default InternalError;
