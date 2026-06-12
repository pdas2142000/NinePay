import { View, Text } from 'react-native';
import React from 'react';
import { NotFoundStyles as styles } from './styles';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';

interface NotFoundProps {
    title?: string;
    containerStyle?: any;
}

const NotFound: React.FC<NotFoundProps> = ({ title, containerStyle }) => {
    return (
        <View style={[styles.np_container, containerStyle]}>
            <View style={styles.np_anim_box}>
                <AnimatedLottie
                    {...{
                        source: require('../../../assets/animation/not_found.json'),
                    }}
                />
            </View>
            <Text style={styles.np_text}>{title ?? 'Data not found'}</Text>
        </View>
    );
};

export default NotFound;
