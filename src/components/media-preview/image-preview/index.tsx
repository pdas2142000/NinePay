/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Library */
import FastImage from 'react-native-fast-image';

/**Components */
import ImageBox from '@comp/image-box';

/**Styles */
import { PreviewImageBoxStyles as styles } from './styles';

/*Types*/

type PreviewImageBoxProps = {
    image: any;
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
