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
    children?: React.ReactNode;
    footer?: React.ReactNode;
}

const NoticeCard: React.FC<NoticeCardProps> = ({
    title,
    description,
    icon,
    style,
    children,
    footer,
}) => (
    <View
        style={[
            styles.container,
            footer ? styles.withFooter : undefined,
            style,
        ]}
    >
        {footer ? (
            <View style={styles.headerRow}>
                <View style={styles.icon}>{icon}</View>
                <View style={styles.copy}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description}>{description}</Text>
                    {children}
                </View>
            </View>
        ) : (
            <>
                <View style={styles.icon}>{icon}</View>
                <View style={styles.copy}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description}>{description}</Text>
                    {children}
                </View>
            </>
        )}
        {footer}
    </View>
);

export default NoticeCard;
