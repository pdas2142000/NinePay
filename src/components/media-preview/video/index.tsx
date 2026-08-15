/**React Imports */
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

/**Library */
import Video from 'react-native-video';
import ReactNativeBlobUtil from 'react-native-blob-util';

/**Components */
import Spinner from '@comp/spinner';

/**Styles */
import { VideoPlayerContentStyles as styles } from './styles';
import { colors } from '@theme';

interface VideoPlayerContentProps {
    url: string;
}

const VideoPlayerContent: React.FC<VideoPlayerContentProps> = ({ url }) => {
    const [videoUri, setVideoUri] = useState('');
    const [preparing, setPreparing] = useState(true);
    const [mediaLoading, setMediaLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        const prepareVideo = async () => {
            try {
                setPreparing(true);
                setMediaLoading(true);
                setHasError(false);

                if (!url) {
                    setVideoUri('');
                    return;
                }

                if (url.startsWith('http://') || url.startsWith('https://')) {
                    setVideoUri(url);
                    return;
                }

                if (url.startsWith('content://')) {
                    const destination = `${
                        ReactNativeBlobUtil.fs.dirs.CacheDir
                    }/video_${Date.now()}.mp4`;
                    await ReactNativeBlobUtil.fs.cp(url, destination);
                    setVideoUri(`file://${destination}`);
                    return;
                }

                setVideoUri(url.startsWith('file://') ? url : `file://${url}`);
            } catch (error) {
                console.log('Prepare Video Error:', error);
                setHasError(true);
                setVideoUri('');
            } finally {
                setPreparing(false);
            }
        };

        prepareVideo();
    }, [url]);

    return (
        <View style={styles.np_wrapper}>
            <View style={styles.np_media_label_row}>
                <View style={styles.np_status_dot} />
                <Text style={styles.np_media_label}>Video preview</Text>
            </View>
            <View style={styles.np_container}>
                {!preparing && videoUri && !hasError && (
                    <Video
                        source={{ uri: videoUri }}
                        style={styles.np_video}
                        controls
                        resizeMode="contain"
                        paused={false}
                        onLoadStart={() => setMediaLoading(true)}
                        onLoad={() => setMediaLoading(false)}
                        onError={(error) => {
                            console.log('Video Error:', error);
                            setMediaLoading(false);
                            setHasError(true);
                        }}
                    />
                )}
                {(preparing || mediaLoading) && !hasError && (
                    <View style={styles.np_loader_box}>
                        <Spinner
                            color={colors.np_primary}
                            backgroundColor={colors.np_white + '33'}
                        />
                        <Text style={styles.np_loader_text}>
                            Preparing video...
                        </Text>
                    </View>
                )}
                {(hasError || (!preparing && !videoUri)) && (
                    <View style={styles.np_error_box}>
                        <Text style={styles.np_error_title}>
                            Video unavailable
                        </Text>
                        <Text style={styles.np_error_text}>
                            This video could not be loaded for preview.
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
};

export default VideoPlayerContent;
