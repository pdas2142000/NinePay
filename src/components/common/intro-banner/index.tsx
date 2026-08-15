/**React Imports */
import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';

/**Styles */
import { IntroBannerStyles as styles } from './styles';

interface IntroBannerProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    style?: StyleProp<ViewStyle>;
}

const IntroBanner: React.FC<IntroBannerProps> = ({
    title,
    description,
    icon,
    style,
}) => (
    <View style={[styles.container, style]}>
        <View style={styles.decorTop} />
        <View style={styles.decorBottom} />
        <View style={styles.icon}>{icon}</View>
        <View style={styles.copy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </View>
    </View>
);

export default IntroBanner;
