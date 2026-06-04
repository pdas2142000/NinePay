import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { HelpCenterStyles as styles } from './styles';

interface UploadsFiledsProps {
    headerTitle: string;
    headerSubText: string;
    onPress: () => void;
    inputPlaceholder: string;
    placeHolderSubText: string;
    buttonText?: string;
}

const UploadsFileds: React.FC<UploadsFiledsProps> = ({
    headerTitle,
    headerSubText,
    onPress,
    inputPlaceholder,
    placeHolderSubText,
    buttonText,
}) => {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Text>Icon</Text>
                </View>
                <View style={styles.headerTextContainer}>
                    <Text style={styles.title}>{headerTitle}</Text>
                    <Text style={styles.subtitle}>{headerSubText}</Text>
                </View>
            </View>
            <View style={styles.form}>
                {/* Upload Area */}
                <TouchableOpacity activeOpacity={0.8} style={styles.uploadBox}>
                    <Text style={styles.uploadText}>{inputPlaceholder}</Text>
                    <Text style={styles.fileInfo}>{placeHolderSubText}</Text>
                </TouchableOpacity>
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
