import { View } from 'react-native';
import React from 'react';
import { PreviewImageBoxStyles as styles } from './styles';
import ImageBox from '../../image-box/ImageBox';
import FastImage from 'react-native-fast-image';

/*Types*/

type PreviewImageBoxProps = {
    image: string;
    mode: keyof typeof FastImage.resizeMode;
};

const PreviewImageBox: React.FC<PreviewImageBoxProps> = ({ image, mode }) => {
    return (
        <View style={styles.np_preview_image_container}>
            <ImageBox
                {...{
                    source: image,
                    resizeMode: mode,
                }}
            />
        </View>
    );
};

export default PreviewImageBox;
