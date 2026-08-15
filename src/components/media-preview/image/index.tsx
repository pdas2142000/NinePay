/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Components */
import ImageBox from '@comp/image-box';

/**Styles */
import { ImageContentStyles as styles } from './styles';

interface ImageContentProps {
    url: string;
}

const ImageContent: React.FC<ImageContentProps> = ({ url }) => {
    const imageSource = url
        ? {
              uri:
                  url.startsWith('http://') ||
                  url.startsWith('https://') ||
                  url.startsWith('file://')
                      ? url
                      : `file://${url}`,
          }
        : undefined;

    return (
        <View style={styles.wrapper}>
            <View style={styles.mediaLabelRow}>
                <View style={styles.statusDot} />
                <Text style={styles.mediaLabel}>Image preview</Text>
            </View>
            <View style={styles.container}>
                {imageSource ? (
                    <ImageBox source={imageSource} resizeMode="contain" />
                ) : (
                    <View style={styles.emptyBox}>
                        <Text style={styles.emptyTitle}>Image unavailable</Text>
                        <Text style={styles.emptyText}>
                            This image could not be loaded for preview.
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
};

export default ImageContent;
