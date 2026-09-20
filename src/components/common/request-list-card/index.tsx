import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import PulseButton from '@comp/pulse-button';
import RightIcon from '@svgs/angle-right.svg';
import { colors, IconProps } from '@theme';

import { RequestListCardStyles as styles } from './styles';

interface RequestListCardProps {
    category?: string;
    date: string;
    title: string;
    subtitle: string;
    status: string;
    statusColor: string;
    onPress?: () => void;
    accessibilityLabel: string;
    actionMeta?: React.ReactNode;
}

/** Shared row used by support requests and BBPS transaction history. */
const RequestListCard: React.FC<RequestListCardProps> = ({
    category,
    date,
    title,
    subtitle,
    status,
    statusColor,
    onPress,
    accessibilityLabel,
    actionMeta,
}) => (
    <TouchableOpacity
        activeOpacity={0.75}
        style={styles.np_request_card}
        accessibilityRole={onPress ? 'button' : undefined}
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        disabled={!onPress}
    >
        <View style={styles.np_card_top_row}>
            <View style={styles.np_category_row}>
                {category && (
                    <View style={styles.np_type_badge}>
                        <Text style={styles.np_type_text} numberOfLines={1}>
                            {category}
                        </Text>
                    </View>
                )}
                {actionMeta}
            </View>
            <Text style={styles.np_date_text}>{date}</Text>
        </View>
        <View style={styles.np_card_body}>
            <View style={styles.np_request_copy}>
                <Text
                    style={styles.np_request_reference}
                    numberOfLines={1}
                    ellipsizeMode="middle"
                >
                    {title}
                </Text>
                <Text
                    style={styles.np_request_hint}
                    numberOfLines={1}
                    ellipsizeMode="middle"
                >
                    {subtitle}
                </Text>
            </View>
            <View style={styles.np_card_action}>
                <PulseButton color={statusColor} value={status} size={5} />
                <View style={styles.np_direction_box}>
                    <RightIcon {...IconProps(14)} fill={colors.np_primary} />
                </View>
            </View>
        </View>
    </TouchableOpacity>
);

export default RequestListCard;
