/**React Imports */
import React, { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

/*library*/
import FastImage from 'react-native-fast-image';

/*Local Import*/
import { ImageBoxStyles as styles } from './styles';

/*Types*/
interface ImageBoxProps {
    uri?: string;
    fallbackSource?: any;
    resizeMode?: keyof typeof FastImage.resizeMode;
}

/*Main export*/
const ImageBox: React.FC<ImageBoxProps> = ({
    uri,
    fallbackSource,
    resizeMode = 'cover',
}) => {
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);
    return (
        <>
            <FastImage
                style={styles.np_image}
                source={
                    error
                        ? fallbackSource
                        : {
                              uri,
                          }
                }
                resizeMode={FastImage.resizeMode[resizeMode]}
                onLoadEnd={() => setLoading(false)}
                onError={() => {
                    setLoading(false);
                    setError(true);
                }}
            />

            {loading && (
                <View style={styles.np_loader}>
                    <ActivityIndicator size="small" />
                </View>
            )}
        </>
    );
};

export default ImageBox;
