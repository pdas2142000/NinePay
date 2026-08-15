/**React Imports */
import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';

/**Styles */
import { NoticeCardStyles as styles } from './styles';

interface NoticeCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}

const NoticeCard: React.FC<NoticeCardProps> = ({
    title,
    description,
    icon,
    style,
}) => (
    <View style={[styles.container, style]}>
        <View style={styles.icon}>{icon}</View>
        <View style={styles.copy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </View>
    </View>
);

export default NoticeCard;
