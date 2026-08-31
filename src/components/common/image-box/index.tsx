/**React Imports */
import React, { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';

/**Library */
import FastImage from 'react-native-fast-image';

/**Components */
import Spinner from '@comp/spinner';
import { IconProps } from '@theme';

/**Styles */
import { ImageBoxStyles as styles } from './styles';

/*Types*/
interface ImageBoxProps {
    source?: any;
    fallbackSource?: any;
    resizeMode?: keyof typeof FastImage.resizeMode;
    imageStyle?: any;
    onLoad?: () => void;
    FallbackIcon?: React.ComponentType<any>;
    fallbackIconSize?: number;
}

/*Main export*/
const ImageBox: React.FC<ImageBoxProps> = ({
    source,
    fallbackSource,
    resizeMode = 'cover',
    imageStyle,
    onLoad,
    FallbackIcon,
    fallbackIconSize = 32,
}) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [showLoader, setShowLoader] = useState<boolean>(false);
    const [error, setError] = useState<boolean>(false);
    const imageOpacity = useRef(new Animated.Value(0)).current;
    const sourceKey =
        typeof source === 'object' && source !== null ? source.uri : source;

    useEffect(() => {
        setError(false);
    }, [sourceKey]);

    useEffect(() => {
        if (!loading) {
            setShowLoader(false);
            return;
        }

        const loaderTimer = setTimeout(() => setShowLoader(true), 180);

        return () => clearTimeout(loaderTimer);
    }, [loading]);

    const imageSource = error
        ? fallbackSource
        : typeof source === 'string'
        ? { uri: source } // remote image
        : source || fallbackSource; // local image

    const handleLoadStart = () => {
        imageOpacity.stopAnimation();
        imageOpacity.setValue(0);
        setLoading(true);
    };

    const handleLoad = () => {
        Animated.timing(imageOpacity, {
            toValue: 1,
            duration: 180,
            useNativeDriver: true,
        }).start();
        onLoad?.();
    };

    const handleLoadEnd = () => {
        setLoading(false);
    };

    if ((!source || error) && FallbackIcon) {
        return (
            <View style={styles.np_container}>
                <FallbackIcon {...IconProps(fallbackIconSize)} />
            </View>
        );
    }

    return (
        <View style={styles.np_container}>
            <Animated.View style={[styles.np_image, { opacity: imageOpacity }]}>
                <FastImage
                    style={[styles.np_image, imageStyle]}
                    source={imageSource}
                    resizeMode={FastImage.resizeMode[resizeMode]}
                    onLoadStart={handleLoadStart}
                    onLoad={handleLoad}
                    onLoadEnd={handleLoadEnd}
                    onError={() => {
                        setLoading(false);
                        setError(true);
                    }}
                />
            </Animated.View>

            {showLoader && (
                <View style={styles.np_loader}>
                    <Spinner size={20} />
                </View>
            )}
        </View>
    );
};

export default ImageBox;
