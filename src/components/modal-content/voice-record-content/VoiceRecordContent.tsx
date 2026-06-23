/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { forwardRef, useImperativeHandle } from 'react';

/*Local Import*/
import { VoiceRecordContentStyles as styles } from './styles';
import { useVoiceRecord } from '@viewmodels/content-viewmodels/useVoiceRecord';
import { colors, IconProps } from '../../../theme';

/**Components */
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';

/**Icons */
import RecordStartIcon from '@svgs/help-centre/record-start.svg';
import RecordStopIcon from '@svgs/help-centre/record-stop.svg';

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
            useVoiceRecord({
                onChange,
            });

        useImperativeHandle(ref, () => ({
            stopRecording: async () => {
                if (recording) {
                    await handleStop();
                }
            },
        }));

        return (
            <View style={styles.np_container}>
                {/* Decorative Visualizer Element */}
                <View style={styles.visualizerContainer}>
                    {recording ? (
                        <>
                            <AnimatedLottie
                                {...{
                                    source: require('../../../assets/animation/recoding.json'),
                                }}
                            />
                            {/* <View style={styles.timerContainer}>
                                <Text style={styles.timerText}>
                                    {remainingTime}s
                                </Text>

                                <Text style={styles.timerSubText}>
                                    Auto stop after 30s
                                </Text>
                            </View> */}
                        </>
                    ) : (
                        <Text
                            style={[
                                styles.visualizerText,
                                {
                                    color: audioPath
                                        ? colors.np_green
                                        : colors.np_text,
                                },
                            ]}
                        >
                            {audioPath
                                ? 'Successfully recorded your voice.'
                                : `Start recording and explain the issue briefly in any local language.`}
                        </Text>
                    )}
                </View>

                {/* Primary Action Button */}
                <View style={styles.np_record_Button_container}>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        style={[
                            styles.recordButton,
                            recording && styles.recordButtonActive,
                        ]}
                        onPress={recording ? handleStop : handleStart}
                    >
                        {recording ? (
                            <RecordStopIcon
                                {...IconProps(30)}
                                fill={colors.np_error}
                            />
                        ) : (
                            <RecordStartIcon
                                {...IconProps(30)}
                                fill={colors.np_primary}
                            />
                        )}
                    </TouchableOpacity>
                    <Text style={styles.np_record_Button_text}>
                        {recording
                            ? `Tap to Stop • Auto stop after ${remainingTime}s`
                            : 'Tap to Record (30s Max)'}
                    </Text>
                </View>
            </View>
        );
    },
);

export default VoiceRecordContent;
