import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { HelpCenterStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';

interface UploadsFiledsProps {
    headerTitle: string;
    headerSubText: string;
    onPress: () => void;
    buttonText?: string;
    children: React.ReactNode;
    HeaderIcon?: any;
    HeaderIconSize?: number;
}

const UploadsFileds: React.FC<UploadsFiledsProps> = ({
    headerTitle,
    headerSubText,
    onPress,
    buttonText,
    children,
    HeaderIcon,
    HeaderIconSize = 20,
}) => {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <HeaderIcon
                        {...IconProps(HeaderIconSize)}
                        fill={colors.np_primary}
                    />
                </View>
                <View style={styles.headerTextContainer}>
                    <Text style={styles.title}>{headerTitle}</Text>
                    <Text style={styles.subtitle}>{headerSubText}</Text>
                </View>
            </View>
            <View style={styles.form}>
                {/* Upload Area */}
                {children}
                {/* Actions */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.uploadButton}
                        onPress={onPress}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.uploadButtonText}>
                            {buttonText || 'Upload Image'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default UploadsFileds;
