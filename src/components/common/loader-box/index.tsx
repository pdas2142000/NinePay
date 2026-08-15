/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Components */
import Spinner from '@comp/spinner';

/**Styles */
import { LoaderBoxStyles as styles } from './styles';
import { colors, ms } from '@theme';

const LoaderBox: React.FC = () => {
    return (
        <View style={styles.np_loader_box}>
            <Spinner
                {...{
                    size: ms(25),
                    strokeWidth: ms(3),
                    backgroundColor: colors.np_text + '80',
                    color: colors.np_primary,
                }}
            />
            <Text style={styles.np_loader_text}>Loading...</Text>
        </View>
    );
};

export default LoaderBox;
