import AudioRecord from 'react-native-audio-record';
import Sound from 'react-native-sound';

Sound.setCategory('Playback');

let player: Sound | null = null;
let initialized = false;

const playLocalSound = (file: string) => {
    const sound = new Sound(file, Sound.MAIN_BUNDLE, (error) => {
        if (error) {
            console.log('Failed to load local sound', error);
            return;
        }
        sound.play(() => {
            sound.release();
        });
    });
};

// 1. Turned this into an async function
export const initRecorder = async (): Promise<void> => {
    if (initialized) {
        return;
    }

    // AudioRecord.init is synchronous on JS side but sets up native configs.
    // It's safest to initialize it properly.
    AudioRecord.init({
        sampleRate: 16000,
        channels: 1,
        bitsPerSample: 16,
        wavFile: 'voice.wav',
    });

    initialized = true;
};

export const startRecording = async () => {
    // 2. Await initialization to ensure configurations settle
    await initRecorder();

    // 3. Small safety buffer to let the native AudioRecord instance allocate
    await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 100);
    });

    // Start recording
    AudioRecord.start();

    // Play feedback sound AFTER recording starts
    playLocalSound('record.mp3');
};

export const stopRecording = async (): Promise<string> => {
    const path = await AudioRecord.stop();
    playLocalSound('record.mp3');
    return path;
};

export const playRecording = (path: string): Promise<void> => {
    return new Promise((resolve) => {
        player?.release();

        const uri = path.startsWith('file://') ? path : `file://${path}`;

        player = new Sound(uri, '', (error) => {
            if (error) {
                resolve();
                return;
            }

            player?.play(() => {
                player?.release();
                player = null;
                resolve();
            });
        });
    });
};

export const pauseRecording = () => {
    player?.pause();
};

export const stopPlaying = () => {
    player?.stop();
    player?.release();
    player = null;
};
