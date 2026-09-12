/**React Imports */
import React from 'react';
import {
    StyleProp,
    Text,
    TextProps,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ActionListCardStyles as styles } from './styles';

interface ActionListCardProps {
    title: string;
    subtitle?: string;
    subtitleContent?: React.ReactNode;
    footerContent?: React.ReactNode;
    leading?: React.ReactNode;
    titleAccessory?: React.ReactNode;
    meta?: React.ReactNode;
    trailing?: React.ReactNode;
    state?: React.ReactNode;
    showChevron?: boolean;
    stackTrailing?: boolean;
    highlighted?: boolean;
    disabled?: boolean;
    onPress?: () => void;
    accessibilityLabel?: string;
    style?: StyleProp<ViewStyle>;
    leadingStyle?: StyleProp<ViewStyle>;
    titleProps?: TextProps;
    subtitleProps?: TextProps;
}

const ActionListCard: React.FC<ActionListCardProps> = ({
    title,
    subtitle,
    subtitleContent,
    footerContent,
    leading,
    titleAccessory,
    meta,
    trailing,
    state,
    showChevron = false,
    stackTrailing = false,
    highlighted = false,
    disabled = false,
    onPress,
    accessibilityLabel,
    style,
    leadingStyle,
    titleProps,
    subtitleProps,
}) => (
    <TouchableOpacity
        activeOpacity={0.75}
        disabled={disabled || !onPress}
        onPress={onPress}
        accessibilityRole={onPress ? 'button' : undefined}
        accessibilityLabel={accessibilityLabel}
        style={[styles.container, highlighted && styles.highlighted, style]}
    >
        <View style={styles.contentRow}>
            {leading ? (
                <View
                    style={[
                        styles.leading,
                        highlighted && styles.leadingHighlighted,
                        leadingStyle,
                    ]}
                >
                    {leading}
                </View>
            ) : null}

            <View style={styles.copy}>
                <View style={styles.titleRow}>
                    <Text
                        {...titleProps}
                        style={[
                            styles.title,
                            highlighted && styles.titleHighlighted,
                            titleProps?.style,
                        ]}
                        numberOfLines={titleProps?.numberOfLines ?? 1}
                    >
                        {title}
                    </Text>
                    {titleAccessory}
                    {meta ? <View style={styles.meta}>{meta}</View> : null}
                </View>
                {subtitleContent ??
                    (subtitle ? (
                        <Text
                            {...subtitleProps}
                            style={[styles.subtitle, subtitleProps?.style]}
                            numberOfLines={subtitleProps?.numberOfLines ?? 2}
                        >
                            {subtitle}
                        </Text>
                    ) : null)}
            </View>

            {stackTrailing && (trailing || showChevron) ? (
                <View style={styles.stackedTrailing}>
                    {trailing}
                    {showChevron ? (
                        <View style={styles.chevron}>
                            <RightIcon
                                {...IconProps(14)}
                                fill={colors.np_primary}
                            />
                        </View>
                    ) : null}
                </View>
            ) : (
                <>
                    {trailing ? (
                        <View style={styles.trailing}>{trailing}</View>
                    ) : null}
                    {showChevron ? (
                        <View style={styles.chevron}>
                            <RightIcon
                                {...IconProps(14)}
                                fill={colors.np_primary}
                            />
                        </View>
                    ) : null}
                </>
            )}
            {state ? <View style={styles.state}>{state}</View> : null}
        </View>
        {footerContent}
    </TouchableOpacity>
);

export default ActionListCard;
