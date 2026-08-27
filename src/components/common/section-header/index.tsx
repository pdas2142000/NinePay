/**React Imports */
import React from 'react';
import {
    StyleProp,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Styles */
import { colors, IconProps, ms } from '@theme';
import { SectionHeaderStyles as styles } from './styles';

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    actionLabel?: string;
    onActionPress?: () => void;
    showAction?: boolean;
    children?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    leadingImage?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    subtitle,
    actionLabel = 'View All',
    onActionPress,
    showAction = false,
    children,
    style,
    leadingImage,
}) => {
    const LeadingImage = leadingImage;

    return (
        <View style={[styles.container, style]}>
            <View
                style={[styles.headingGroup, { gap: leadingImage ? 0 : ms(8) }]}
            >
                <View style={styles.accent} />
                {LeadingImage ? (
                    <View style={styles.np_image_box}>
                        <LeadingImage width="100%" height="100%" />
                    </View>
                ) : null}
                <View style={styles.copy}>
                    <Text style={styles.title}>{title}</Text>
                    {subtitle ? (
                        <Text style={styles.subtitle}>{subtitle}</Text>
                    ) : null}
                </View>
            </View>

            {children ??
                (showAction && onActionPress ? (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        style={styles.action}
                        onPress={onActionPress}
                        accessibilityRole="button"
                        accessibilityLabel={`${actionLabel}: ${title}`}
                    >
                        <Text style={styles.actionText}>{actionLabel}</Text>
                        <RightIcon
                            {...IconProps(13)}
                            fill={colors.np_primary}
                        />
                    </TouchableOpacity>
                ) : null)}
        </View>
    );
};

export default SectionHeader;
