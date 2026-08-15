/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import usePlayerContent from './useAudioPlayer';

/**Components */
import AnimatedLottie from '@comp/animated-lottie';

/**Icons */
import PlayIcon from '@svgs/help-center/play.svg';
import PauseIcon from '@svgs/help-center/pause.svg';

/**Styles */
import { PlayerContentStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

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
    const progress = duration > 0 ? Math.min(currentTime / duration, 1) : 0;

    return (
        <View style={styles.np_player_container}>
            <View style={styles.np_media_label_row}>
                <View
                    style={[
                        styles.np_status_dot,
                        isPlaying && styles.np_status_dot_active,
                    ]}
                />
                <Text style={styles.np_media_label}>
                    {isPlaying ? 'Playing voice note' : 'Voice note preview'}
                </Text>
            </View>

            <View style={styles.np_player_surface}>
                <View style={styles.np_play_container}>
                    <AnimatedLottie
                        ref={lottieRef}
                        source={require('../../../assets/animations/wave.json')}
                        autoPlay={isPlaying}
                    />
                </View>
                <View style={styles.np_progress_track}>
                    <View
                        style={[
                            styles.np_progress_fill,
                            { width: `${progress * 100}%` },
                        ]}
                    />
                </View>
                <View style={styles.np_controls_row}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_buttons}
                        onPress={togglePlay}
                        accessibilityRole="button"
                        accessibilityLabel={
                            isPlaying ? 'Pause voice note' : 'Play voice note'
                        }
                    >
                        {isPlaying ? (
                            <PauseIcon
                                {...IconProps(24)}
                                fill={colors.np_primary}
                            />
                        ) : (
                            <PlayIcon
                                {...IconProps(24)}
                                fill={colors.np_primary}
                            />
                        )}
                    </TouchableOpacity>
                    <View style={styles.np_time_container}>
                        <Text style={styles.np_time}>
                            {formatTime(currentTime)}
                        </Text>
                        <Text style={styles.np_time_separator}>/</Text>
                        <Text style={styles.np_timeMuted}>
                            {formatTime(duration)}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default PlayerContent;
