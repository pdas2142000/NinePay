/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { ListHeaderStyles as styles } from './styles';
// import { colors, IconProps } from '@theme';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';
import LinearGradient from 'react-native-linear-gradient';
import { colors, IconProps } from '@theme';

/**Types */
interface ListHeaderProps {
    title: string;
    subTitle?: string;
    buttinText?: string;
    onClick?: () => void;
    isRightView?: boolean;
    isChangeDesign?: boolean;
    children?: React.ReactNode;
}

/**Main Export */
const ListHeader: React.FC<ListHeaderProps> = ({
    title,
    subTitle,
    buttinText = 'See all',
    onClick,
    isRightView,
    isChangeDesign,
    children,
}) => {
    return (
        <LinearGradient
            colors={['#f1f3ff', '#e7ebfd', '#E7EAFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.np_container}
        >
            {/* Decorative Background */}
            <View style={styles.np_circleOne} />
            {/* <View style={styles.np_circleTwo} /> */}
            <View style={styles.np_header}>
                <Text style={styles.np_title}>{title}</Text>
                {subTitle && <Text style={styles.np_subTitle}>{subTitle}</Text>}
            </View>
            {children}
            {isRightView && (
                <TouchableOpacity activeOpacity={0.8} onPress={onClick}>
                    <LinearGradient
                        colors={
                            isChangeDesign
                                ? [
                                      colors.np_white + '80',
                                      colors.np_white + '80',
                                  ]
                                : [colors.np_primary, colors.np_secondary]
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[
                            styles.np_button,
                            isChangeDesign && styles.np_btn_border,
                        ]}
                    >
                        <Text
                            style={[
                                styles.np_buttonText,
                                isChangeDesign &&
                                    styles.np_change_btn_text_color,
                            ]}
                        >
                            {buttinText}
                        </Text>
                        <RightIcon
                            {...IconProps(20)}
                            fill={
                                isChangeDesign
                                    ? colors.np_primary
                                    : colors.np_white
                            }
                        />
                    </LinearGradient>
                </TouchableOpacity>
            )}
        </LinearGradient>
    );
};

export default ListHeader;
