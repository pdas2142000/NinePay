/**React Imports */
import { Image } from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { ImageBoxStyles as styles } from './styles';

/*Interface*/
interface ImageBoxProps {
    url: string;
    mode?: 'contain' | 'cover';
}

/*Main export*/
const ImageBox: React.FC<ImageBoxProps> = ({ url, mode = 'cover' }) => {
    const [hasError, setHasError] = useState<boolean>(false);
    return (
        <Image
            source={
                hasError || !url ? require('@images/dummy.png') : { uri: url }
            }
            style={styles.np_image}
            resizeMode={mode}
            onError={() => setHasError(true)}
        />
    );
};

export default ImageBox;
