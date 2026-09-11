import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ActionModal from '@comp/action-modal';
import Button from '@comp/button';
import LockIcon from '@svgs/lock.svg';
import { colors, fonts, IconProps, ms } from '@theme';
import { navigate } from '@navigation/navigationService';
import { useWalletStore } from '@store/wallet/wallet.store';
import { useWalletAccessStore } from '@store/wallet/walletAccess.store';

/** Mounted once at the app root for all wallet-dependent entry points. */
const WalletAccessModal: React.FC = () => {
    const visible = useWalletAccessStore(
        (state) => state.isBlockedModalVisible,
    );
    const closeModal = useWalletAccessStore((state) => state.closeModal);
    const isBlocked = useWalletStore(
        (state) => state.walletDetails?.payInWalletStatus === 'INACTIVE',
    );

    useEffect(() => {
        if (!isBlocked) closeModal();
    }, [isBlocked, closeModal]);

    return (
        <ActionModal
            isModalVisible={visible && isBlocked}
            setIsModalVisible={closeModal}
            onCloseModal={closeModal}
            header="Wallet blocked"
            isModalCenter
        >
            <View style={styles.content}>
                <View style={styles.icon}>
                    <LockIcon {...IconProps(30)} fill={colors.np_error} />
                </View>
                <Text style={styles.title}>Services are unavailable</Text>
                <Text style={styles.description}>
                    Your wallet is blocked, so you cannot use services right
                    now. Please contact us for help with your wallet.
                </Text>
                <Button
                    title="Contact Us"
                    onPress={() => {
                        closeModal();
                        navigate('ContactUsScreen');
                    }}
                />
            </View>
        </ActionModal>
    );
};

const styles = StyleSheet.create({
    content: { padding: ms(20) },
    icon: {
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        width: ms(64),
        height: ms(64),
        borderRadius: ms(20),
        backgroundColor: '#FFF1F2',
        borderWidth: 1,
        borderColor: '#FECDD3',
        marginBottom: ms(16),
    },
    title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(17),
        textAlign: 'center',
    },
    description: {
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        lineHeight: ms(20),
        textAlign: 'center',
        marginTop: ms(8),
    },
});

export default WalletAccessModal;
