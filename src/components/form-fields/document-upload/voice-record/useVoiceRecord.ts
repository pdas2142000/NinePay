/**React Imports */
import { useRef, useState } from 'react';
import { Platform } from 'react-native';

/**Local Import */
import {
    startRecording,
    stopRecording,
    playRecording,
    pauseRecording,
} from '@core/media/recording.service';
import { requestAudioPermission } from '@core/media/permission.service';

/**Context */
import { useBiometric } from '@store/biometric/biometric.selector';

type AudioInfo = {
    fileUri: string;
    filename: string;
    size: number;
    extension: string;
    type: string;
};

const MAX_RECORDING_TIME = 30;

export const useVoiceRecord = ({
    onChange,
}: {
    onChange?: (value: AudioInfo) => void;
}) => {
    const [audioPath, setAudioPath] = useState('');
    const [recording, setRecording] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [remainingTime, setRemainingTime] = useState(MAX_RECORDING_TIME);

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const { setSkipAppLock } = useBiometric();

    const clearRecordingTimer = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    const clearCountdown = () => {
        if (countdownRef.current) {
            clearInterval(countdownRef.current);
            countdownRef.current = null;
        }
    };

    const startCountdown = () => {
        setRemainingTime(MAX_RECORDING_TIME);

        countdownRef.current = setInterval(() => {
            setRemainingTime((prev) => {
                const next = prev - 1;

                if (next <= 0) {
                    clearCountdown();

                    setTimeout(() => {
                        handleStop();
                    }, 0);

                    return 0;
                }

                return next;
            });
        }, 1000);
    };

    const handleStart = async () => {
        try {
            setSkipAppLock(true);
            const hasPermission = await requestAudioPermission();

            if (!hasPermission) {
                console.log('Microphone permission denied');
                return;
            }

            setRecording(true);

            await startRecording();

            startCountdown();

            // Safety auto stop
            timerRef.current = setTimeout(() => {
                handleStop();
            }, MAX_RECORDING_TIME * 1000);
        } catch (e) {
            setRecording(false);

            clearRecordingTimer();
            clearCountdown();

            console.error('Failed to start recording:', e);
        } finally {
            setSkipAppLock(false);
        }
    };

    const handleStop = async () => {
        try {
            clearRecordingTimer();
            clearCountdown();

            const path = await stopRecording();

            if (!path) {
                setRecording(false);
                return;
            }

            setAudioPath(path);
            setRecording(false);

            const fileUri =
                Platform.OS === 'android' && !path.startsWith('file://')
                    ? `file://${path}`
                    : path;

            const filename = path.split('/').pop() || 'unknown.wav';

            const extension = filename.split('.').pop()?.toLowerCase() || 'wav';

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

                onChange?.({
                    fileUri,
                    filename,
                    size: blob.size,
                    extension,
                    type,
                });
            } catch (e) {
                console.log('Failed reading audio', e);
            }
            setRemainingTime(MAX_RECORDING_TIME);
        } catch (e) {
            console.error('Failed to stop recording:', e);
            clearRecordingTimer();
            clearCountdown();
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
        remainingTime,
    };
};
