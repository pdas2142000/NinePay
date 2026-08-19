/**React Imports */
import { View, Text, ViewStyle, StyleProp } from 'react-native';
import React from 'react';

/**Components */
import AnimatedLottie from '@comp/animated-lottie';

/**Styles */
import { NotFoundStyles as styles } from './styles';

interface NotFoundProps {
    title?: string;
    containerStyle?: StyleProp<ViewStyle>;
    isShowAnim?: boolean;
}

const NotFound: React.FC<NotFoundProps> = ({
    title,
    containerStyle,
    isShowAnim,
}) => {
    return (
        <View
            style={[
                styles.np_container,
                containerStyle,
                { flex: isShowAnim ? 1 : 0 },
            ]}
        >
            {isShowAnim && (
                <View style={styles.np_anim_box}>
                    <AnimatedLottie
                        {...{
                            source: require('../../../assets/animations/not-found.json'),
                        }}
                    />
                </View>
            )}
            <Text style={styles.np_text}>{title ?? 'Data not found'}</Text>
        </View>
    );
};

export default NotFound;
