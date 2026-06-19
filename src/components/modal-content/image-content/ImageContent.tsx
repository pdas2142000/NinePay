import { View } from 'react-native';
import React from 'react';
import { ImageContentStyles as styles } from './styles';
import ImageBox from '../../../components/common/image-box/ImageBox';

interface ImageContentProps {
    url: string;
}

const ImageContent: React.FC<ImageContentProps> = ({ url }) => {
    if (!url) return null;

    const imageSource =
        url.startsWith('http://') ||
        url.startsWith('https://') ||
        url.startsWith('file://')
            ? { uri: url }
            : { uri: `file://${url}` };

    return (
        <View style={styles.container}>
            <ImageBox
                {...{
                    source: imageSource,
                    resizeMode: 'contain',
                }}
            />
        </View>
    );
};

export default ImageContent;
