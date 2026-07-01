/**React Imports */
import React, { useState } from 'react';
import { View } from 'react-native';

/*library*/
import FastImage from 'react-native-fast-image';

/*Local Import*/
import { ImageBoxStyles as styles } from './styles';
import { ms } from '../../../theme';
import Spinner from '@comp/spinner/Spinner';

/*Types*/
interface ImageBoxProps {
    source?: any;
    fallbackSource?: any;
    resizeMode?: keyof typeof FastImage.resizeMode;
}

/*Main export*/
const ImageBox: React.FC<ImageBoxProps> = ({
    source,
    fallbackSource,
    resizeMode = 'cover',
}) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);

    const imageSource = error
        ? fallbackSource
        : typeof source === 'string'
        ? { uri: source } // remote image
        : source; // local image

    return (
        <>
            <FastImage
                style={styles.np_image}
                source={imageSource}
                resizeMode={FastImage.resizeMode[resizeMode]}
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
                onError={() => {
                    setLoading(false);
                    setError(true);
                }}
            />

            {loading && (
                <View style={styles.np_loader}>
                    <Spinner
                        {...{
                            size: ms(24),
                        }}
                    />
                </View>
            )}
        </>
    );
};

export default ImageBox;
