import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import ActionModal from '@comp/action-modal';
import InfoIcon from '@svgs/info.svg';
import { colors, fonts, IconProps, ms } from '@theme';

interface MaintenanceModalProps {
    visible: boolean;
    title: string;
    message: string;
}

const MaintenanceModal: React.FC<MaintenanceModalProps> = ({
    visible,
    title,
    message,
}) => (
    <ActionModal
        isModalVisible={visible}
        setIsModalVisible={() => undefined}
        header={title}
        onCloseModal={() => undefined}
        isModalCenter
        isShowCloseButton={false}
    >
        <View style={styles.content}>
            <View style={styles.icon}>
                <InfoIcon {...IconProps(30)} fill={colors.np_orange} />
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
        </View>
    </ActionModal>
);

const styles = StyleSheet.create({
    content: {
        paddingHorizontal: ms(20),
        paddingVertical: ms(24),
        alignItems: 'center',
    },
    icon: {
        width: ms(64),
        height: ms(64),
        borderRadius: ms(20),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_orange + '12',
        borderWidth: 1,
        borderColor: colors.np_orange + '30',
    },
    title: {
        marginTop: ms(16),
        color: colors.np_text,
        fontFamily: fonts.Font_700,
        fontSize: ms(17),
        textAlign: 'center',
    },
    message: {
        marginTop: ms(8),
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        lineHeight: ms(20),
        textAlign: 'center',
    },
});

export default MaintenanceModal;
