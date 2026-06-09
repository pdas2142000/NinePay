import { View, Text, TouchableOpacity } from 'react-native';
import React, { forwardRef, useImperativeHandle } from 'react';
import { VoiceRecordContentStyles as styles } from './styles';
import { useVoiceRecord } from '../../../viewmodels/content-viewmodels/useVoiceRecord';
import AnimatedLottie from '../../../components/common/animated-lottie/AnimatedLottie';
import RecordStartIcon from '@svgs/help-centre/record-start.svg';
import RecordStopIcon from '@svgs/help-centre/record-stop.svg';
import { colors, IconProps } from '../../../theme';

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
        const { audioPath, recording, handleStart, handleStop } =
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
                        <AnimatedLottie
                            {...{
                                source: require('../../../assets/animation/recoding.json'),
                            }}
                        />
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
                                : `Start recording and explain\nthe issue briefly.`}
                        </Text>
                    )}
                </View>

                {/* Primary Action Button */}
                <TouchableOpacity
                    activeOpacity={0.85}
                    style={[styles.recordButton]}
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
            </View>
        );
    },
);

export default VoiceRecordContent;
