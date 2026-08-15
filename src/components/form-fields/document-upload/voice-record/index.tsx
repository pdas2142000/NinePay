/**React Imports */
import React, { forwardRef, useImperativeHandle } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { useVoiceRecord } from './useVoiceRecord';

/**Components */
import AnimatedLottie from '@comp/animated-lottie';

/**Icons */
import RecordStartIcon from '@svgs/help-center/record-start.svg';
import RecordStopIcon from '@svgs/help-center/record-stop.svg';

/**Styles */
import { VoiceRecordContentStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

type AudioInfo = {
    fileUri: string;
    filename: string;
    size: number;
    extension: string;
};

interface VoiceRecordContentProps {
    onChange: (value: AudioInfo) => void;
}

export interface VoiceRecordRef {
    stopRecording: () => Promise<void>;
}

const VoiceRecordContent = forwardRef<VoiceRecordRef, VoiceRecordContentProps>(
    ({ onChange }, ref) => {
        const { audioPath, recording, handleStart, handleStop, remainingTime } =
            useVoiceRecord({ onChange });

        useImperativeHandle(ref, () => ({
            stopRecording: async () => {
                if (recording) await handleStop();
            },
        }));

        return (
            <View style={styles.np_container}>
                <View style={styles.np_status_row}>
                    <View
                        style={[
                            styles.np_status_dot,
                            recording && styles.np_status_dot_recording,
                            audioPath && styles.np_status_dot_success,
                        ]}
                    />
                    <Text
                        style={[
                            styles.np_status_text,
                            recording && styles.np_status_text_recording,
                            audioPath && styles.np_status_text_success,
                        ]}
                    >
                        {recording
                            ? 'Recording in progress'
                            : audioPath
                            ? 'Voice note recorded'
                            : 'Ready to record'}
                    </Text>
                    {recording && (
                        <View style={styles.np_timer_badge}>
                            <Text style={styles.np_timer_text}>
                                00:{remainingTime.toString().padStart(2, '0')}
                            </Text>
                        </View>
                    )}
                </View>

                <View style={styles.visualizerContainer}>
                    {recording ? (
                        <View style={styles.np_animation_box}>
                            <AnimatedLottie
                                source={require('../../../../assets/animations/recording.json')}
                            />
                        </View>
                    ) : (
                        <Text
                            style={[
                                styles.visualizerText,
                                audioPath && styles.visualizerTextSuccess,
                            ]}
                        >
                            {audioPath
                                ? 'Your voice note is ready. Record again if you want to replace it.'
                                : 'Briefly explain the issue in any language. Recording stops automatically after 30 seconds.'}
                        </Text>
                    )}
                </View>

                <View style={styles.np_record_Button_container}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={[
                            styles.recordButton,
                            recording && styles.recordButtonActive,
                        ]}
                        onPress={recording ? handleStop : handleStart}
                        accessibilityRole="button"
                        accessibilityLabel={
                            recording
                                ? 'Stop voice recording'
                                : 'Start voice recording'
                        }
                    >
                        {recording ? (
                            <RecordStopIcon
                                {...IconProps(27)}
                                fill={colors.np_error}
                            />
                        ) : (
                            <RecordStartIcon
                                {...IconProps(27)}
                                fill={colors.np_primary}
                            />
                        )}
                    </TouchableOpacity>
                    <View style={styles.np_action_copy}>
                        <Text style={styles.np_record_Button_text}>
                            {recording
                                ? 'Tap to stop recording'
                                : audioPath
                                ? 'Record again'
                                : 'Tap to start recording'}
                        </Text>
                        <Text style={styles.np_record_hint}>
                            {recording
                                ? `Auto-stops in ${remainingTime}s`
                                : 'Maximum duration: 30 seconds'}
                        </Text>
                    </View>
                </View>
            </View>
        );
    },
);

export default VoiceRecordContent;
