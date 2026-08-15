/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Components */
import ActionModal from '@comp/action-modal';
import Button from '@comp/button';

/**Icons */
import InfoIcon from '@svgs/info.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { NetworkQualityModalStyles as styles } from './styles';

interface NetworkQualityModalProps {
    visible: boolean;
    connectionLabel: string;
    onClose: () => void;
    onCheckConnection: () => void;
    isChecking: boolean;
}

const NetworkQualityModal: React.FC<NetworkQualityModalProps> = ({
    visible,
    connectionLabel,
    onClose,
    onCheckConnection,
    isChecking,
}) => (
    <ActionModal
        isModalVisible={visible}
        setIsModalVisible={(nextVisible) => {
            if (!nextVisible) onClose();
        }}
        header="Weak network detected"
        onCloseModal={onClose}
        isModalCenter
    >
        <View style={styles.container}>
            <View style={styles.icon}>
                <InfoIcon {...IconProps(25)} fill={colors.np_orange} />
            </View>
            <Text style={styles.title}>Your connection may be slow</Text>
            <Text style={styles.description}>
                Requests can take longer or fail on a weak network. Please keep
                this screen open while a payment or form submission is in
                progress.
            </Text>
            <View style={styles.connectionCard}>
                <Text style={styles.connectionLabel}>Current connection</Text>
                <Text style={styles.connectionValue}>{connectionLabel}</Text>
            </View>
            <Text style={styles.hint}>
                Try moving to a better signal area or switching between mobile
                data and Wi-Fi before retrying.
            </Text>
            <Button
                title="Check Connection Again"
                onPress={onCheckConnection}
                loading={isChecking}
                disabled={isChecking}
            />
        </View>
    </ActionModal>
);

export default NetworkQualityModal;
