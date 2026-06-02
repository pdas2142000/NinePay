/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { ListHeaderStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';
import AnimateView from '../animate-view/AnimateView';

/**Types */
interface ListHeaderProps {
    title?: string;
    onPress?: () => void;
    isRightView?: boolean;
}

/**Main Export */
const ListHeader: React.FC<ListHeaderProps> = ({
    title,
    onPress,
    isRightView,
}) => {
    return (
        <View style={styles.np_transactions_header}>
            <AnimateView
                {...{
                    translateX: -20,
                    opacityValue: 1,
                    duration: 450,
                    delay: 100,
                }}
            >
                <Text style={styles.np_box_title}>
                    {title || 'Recent Transactions'}
                </Text>
            </AnimateView>
            {isRightView && (
                <AnimateView
                    {...{
                        translateX: 20,
                        opacityValue: 1,
                        duration: 450,
                        delay: 200,
                    }}
                >
                    <TouchableOpacity
                        style={styles.np_box_button}
                        onPress={onPress}
                    >
                        <Text style={styles.np_box_text}>See all</Text>
                        <RightIcon
                            {...IconProps(15)}
                            fill={colors.np_primary}
                        />
                    </TouchableOpacity>
                </AnimateView>
            )}
        </View>
    );
};

export default ListHeader;
