import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { PlayerContentStyles as styles } from './styles';
import AnimatedLottie from '../../../components/common/animated-lottie/AnimatedLottie';
import PlayIcon from '@svgs/help-centre/play.svg';
import PauseIcon from '@svgs/help-centre/pause.svg';
import { colors, IconProps } from '../../../theme';
import usePlayerContent from '../../../viewmodels/content-viewmodels/help-center/usePlayerContent';

interface PlayerContentProps {
    url: string;
}

const PlayerContent: React.FC<PlayerContentProps> = ({ url }) => {
    const {
        lottieRef,
        isPlaying,
        currentTime,
        duration,
        togglePlay,
        formatTime,
    } = usePlayerContent({ url });

    return (
        <View style={styles.np_player_container}>
            <View style={styles.np_player_wrapper}>
                <View style={styles.np_play_container}>
                    <AnimatedLottie
                        ref={lottieRef}
                        source={require('../../../assets/animation/wave.json')}
                        autoPlay={isPlaying}
                    />
                </View>
                <View style={styles.np_time_container}>
                    <Text style={styles.np_time}>
                        {formatTime(currentTime)}
                    </Text>
                    <Text style={styles.np_time}>/</Text>
                    <Text style={styles.np_time}>{formatTime(duration)}</Text>
                </View>
            </View>
            <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.np_buttons]}
                onPress={togglePlay}
            >
                {isPlaying ? (
                    <PauseIcon {...IconProps(30)} fill={colors.np_primary} />
                ) : (
                    <PlayIcon {...IconProps(30)} fill={colors.np_primary} />
                )}
            </TouchableOpacity>
        </View>
    );
};

export default PlayerContent;
