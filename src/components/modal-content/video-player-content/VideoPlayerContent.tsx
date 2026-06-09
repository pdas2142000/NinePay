import { ActivityIndicator, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { VideoPlayerContentStyles as styles } from './styles';
import Video from 'react-native-video';
import ReactNativeBlobUtil from 'react-native-blob-util';

interface VideoPlayerContentProps {
    url: string;
}

const VideoPlayerContent: React.FC<VideoPlayerContentProps> = ({ url }) => {
    const [videoUri, setVideoUri] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const prepareVideo = async () => {
            try {
                setLoading(true);

                if (!url) {
                    setVideoUri('');
                    return;
                }

                // Remote URL
                if (url.startsWith('http://') || url.startsWith('https://')) {
                    setVideoUri(url);
                    return;
                }

                // Android content URI
                if (url.startsWith('content://')) {
                    const destination = `${
                        ReactNativeBlobUtil.fs.dirs.CacheDir
                    }/video_${Date.now()}.mp4`;

                    await ReactNativeBlobUtil.fs.cp(url, destination);

                    setVideoUri(`file://${destination}`);
                    return;
                }

                // Already a file URI
                if (url.startsWith('file://')) {
                    setVideoUri(url);
                    return;
                }

                // Local path
                setVideoUri(`file://${url}`);
            } catch (error) {
                console.log('Prepare Video Error:', error);
                setVideoUri(url);
            } finally {
                setLoading(false);
            }
        };

        prepareVideo();
    }, [url]);

    if (loading) {
        return (
            <View
                style={{
                    height: 250,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (!videoUri) {
        return null;
    }

    return (
        <View style={styles.np_container}>
            <Video
                source={{ uri: videoUri }}
                style={styles.np_video}
                controls
                resizeMode="contain"
                paused={false}
                onLoad={(data) => {
                    console.log('Video Loaded:', data);
                }}
                onError={(error) => {
                    console.log('Video Error:', JSON.stringify(error, null, 2));
                }}
            />
        </View>
    );
};

export default VideoPlayerContent;
