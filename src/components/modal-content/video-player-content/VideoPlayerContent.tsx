import { View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { VideoPlayerContentStyles as styles } from './styles';
import Video from 'react-native-video';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Spinner from '../../../components/common/spinner/Spinner';
import { colors } from '../../../theme';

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
            <View style={styles.np_loader_box}>
                <Spinner
                    color={colors.np_orange}
                    backgroundColor={colors.np_white}
                />
            </View>
        );
    }

    if (!videoUri) {
        return null;
    }

    console.log('object', videoUri);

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
