import { useState } from 'react';

import {
    startRecording,
    stopRecording,
    playRecording,
    pauseRecording,
} from '../../services/media/recording.service';
import { requestAudioPermission } from '../../services/media/permission.service';
import { Platform } from 'react-native';

type AudioInfo = {
    fileUri: string;
    filename: string;
    size: number;
    extension: string;
};

export const useVoiceRecord = ({
    onChange,
}: {
    onChange?: (value: AudioInfo) => void;
}) => {
    const [audioPath, setAudioPath] = useState('');
    const [recording, setRecording] = useState(false);
    const [playing, setPlaying] = useState(false);

    const handleStart = async () => {
        try {
            // 1. Verify hardware permission first
            const hasPermission = await requestAudioPermission();
            if (!hasPermission) {
                console.log('Microphone permission denied');
                return;
            }

            setRecording(true);
            await startRecording();
        } catch (e) {
            setRecording(false);
            console.error('Failed to start recording:', e);
        }
    };

    const handleStop = async () => {
        try {
            const path = await stopRecording();

            setAudioPath(path);
            setRecording(false);

            const fileUri =
                Platform.OS === 'android' && !path.startsWith('file://')
                    ? `file://${path}`
                    : path;

            const filename = path.split('/').pop() || 'unknown.wav';
            const extension = filename.split('.').pop()?.toLowerCase() || 'wav';

            // Map extension → MIME type
            const mimeTypes: Record<string, string> = {
                wav: 'audio/wav',
                mp3: 'audio/mpeg',
                m4a: 'audio/mp4',
                aac: 'audio/aac',
                ogg: 'audio/ogg',
                webm: 'audio/webm',
            };

            const type = mimeTypes[extension] || 'audio/*';

            try {
                const response = await fetch(fileUri);
                const blob = await response.blob();

                const audioInfo = {
                    fileUri,
                    filename,
                    size: blob.size,
                    extension,
                    type,
                };

                onChange?.(audioInfo);
            } catch (e) {
                console.log('❌ Failed to read binary file size:', e);
            }
        } catch (e) {
            console.error('Failed to stop recording:', e);
            setRecording(false);
        }
    };

    const handlePlay = async () => {
        if (!audioPath) return;

        setPlaying(true);
        await playRecording(audioPath);
        setPlaying(false);
    };

    const handlePause = () => {
        pauseRecording();
        setPlaying(false);
    };

    return {
        recording,
        playing,
        handleStart,
        handleStop,
        handlePlay,
        handlePause,
        audioPath,
    };
};
