/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Icons */
import DownloadIcon from '@svgs/download.svg';
import ShareIcon from '@svgs/share.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ReceiptActionsStyles as styles } from './styles';

interface ReceiptActionsProps {
    onDownload: () => void;
    onShare: () => void;
    disabled?: boolean;
    downloadText?: string;
    shareText?: string;
}

const ReceiptActions: React.FC<ReceiptActionsProps> = ({
    onDownload,
    onShare,
    disabled = false,
    downloadText = 'Download Invoice',
    shareText = 'Share Invoice',
}) => {
    return (
        <View style={styles.np_action_button_box}>
            <TouchableOpacity
                style={styles.np_action_button}
                onPress={onDownload}
                activeOpacity={0.8}
                disabled={disabled}
            >
                <View style={styles.np_action_icon_box}>
                    <DownloadIcon {...IconProps(22)} fill={colors.np_primary} />
                </View>
                <Text style={styles.np_action_button_text}>{downloadText}</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.np_action_button}
                onPress={onShare}
                activeOpacity={0.8}
                disabled={disabled}
            >
                <View style={styles.np_action_icon_box}>
                    <ShareIcon {...IconProps(18)} fill={colors.np_primary} />
                </View>
                <Text style={styles.np_action_button_text}>{shareText}</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ReceiptActions;
