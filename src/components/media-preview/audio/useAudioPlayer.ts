/**React Imports */
import { useEffect, useRef, useState } from 'react';

/**Library */
import Sound from 'react-native-sound';
import LottieView from 'lottie-react-native';

Sound.setCategory('Playback');

type UsePlayerContentProps = {
    url: string;
};

const usePlayerContent = ({ url }: UsePlayerContentProps) => {
    const soundRef = useRef<Sound | null>(null);
    const lottieRef = useRef<LottieView>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (!url) return;

        loadAudio();

        return () => {
            cleanup();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url]);

    const isRemoteUrl = (value: string) =>
        value.startsWith('http://') || value.startsWith('https://');

    const loadAudio = () => {
        cleanup();

        const isRemote = isRemoteUrl(url);

        const sound = new Sound(url, isRemote ? '' : undefined, (error) => {
            if (error) {
                console.log('Audio Load Error:', error);
                return;
            }

            soundRef.current = sound;
            setDuration(sound.getDuration());
            setIsLoaded(true);
        });
    };

    const startTimer = () => {
        stopTimer();

        timerRef.current = setInterval(() => {
            soundRef.current?.getCurrentTime((sec) => {
                setCurrentTime(sec);
            });
        }, 300);
    };

    const stopTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    const play = () => {
        const sound = soundRef.current;
        if (!sound) return;

        lottieRef.current?.play();

        sound.play((success) => {
            stopTimer();
            lottieRef.current?.pause();

            setIsPlaying(false);

            if (success) {
                setCurrentTime(duration);
            }
        });

        startTimer();
        setIsPlaying(true);
    };

    const pause = () => {
        const sound = soundRef.current;
        if (!sound) return;

        sound.pause();
        lottieRef.current?.pause();

        stopTimer();
        setIsPlaying(false);
    };

    const togglePlay = () => {
        if (!isLoaded) return;

        if (isPlaying) {
            pause();
        } else {
            play();
        }
    };

    const stop = () => {
        const sound = soundRef.current;
        if (!sound) return;

        sound.stop(() => {
            setIsPlaying(false);
            setCurrentTime(0);
            lottieRef.current?.pause();
            stopTimer();
        });
    };

    const cleanup = () => {
        stopTimer();

        soundRef.current?.stop(() => {
            soundRef.current?.release();
        });

        soundRef.current = null;
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setIsLoaded(false);
    };

    const formatTime = (sec: number) => {
        const min = Math.floor(sec / 60);
        const seconds = Math.floor(sec % 60);

        return `${String(min).padStart(2, '0')}:${String(seconds).padStart(
            2,
            '0',
        )}`;
    };

    return {
        // refs (for UI)
        lottieRef,

        // state
        isPlaying,
        currentTime,
        duration,
        isLoaded,

        // actions
        play,
        pause,
        stop,
        togglePlay,

        // utils
        formatTime,
    };
};

export default usePlayerContent;
