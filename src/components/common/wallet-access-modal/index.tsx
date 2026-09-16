import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ActionModal from '@comp/action-modal';
import Button from '@comp/button';
import LockIcon from '@svgs/lock.svg';
import WalletIcon from '@svgs/wallet.svg';
import { colors, fonts, IconProps, ms } from '@theme';
import { navigate } from '@navigation/navigationService';
import { useWalletStore } from '@store/wallet/wallet.store';
import {
    needsWalletTopUp,
    useWalletAccessStore,
} from '@store/wallet/walletAccess.store';

/** Mounted once at the app root for all wallet-dependent entry points. */
const WalletAccessModal: React.FC = () => {
    const visible = useWalletAccessStore(
        (state) => state.isBlockedModalVisible,
    );
    const closeModal = useWalletAccessStore((state) => state.closeModal);
    const requiredAmount = useWalletAccessStore(
        (state) => state.requiredAmount,
    );
    const wallet = useWalletStore((state) => state.walletDetails);
    const isBlocked = wallet?.payInWalletStatus === 'INACTIVE';
    const needsActivation = wallet?.payInWalletStatus !== 'ACTIVE';
    const needsTopUp = needsWalletTopUp(wallet, requiredAmount ?? 0);
    const cannotAccessWallet = needsActivation || needsTopUp;
    const isUnderReview = wallet?.walletUserStatus === 'UNDER_REVIEW';
    const needsDocuments = wallet?.walletUserStatus === 'DETAILS_SUBMITTED';
    const header = isBlocked
        ? 'Wallet blocked'
        : !wallet
        ? 'Wallet unavailable'
        : needsTopUp
        ? 'Recharge your wallet'
        : isUnderReview
        ? 'Wallet under review'
        : 'Wallet not active';
    const description = isBlocked
        ? 'Your wallet is blocked, so you cannot use services right now. Please contact us for help with your wallet.'
        : !wallet
        ? 'We could not load your wallet status. Please open your wallet and try again.'
        : needsTopUp
        ? requiredAmount
            ? `Your available wallet balance is insufficient. Add money to maintain at least ₹${requiredAmount.toLocaleString(
                  'en-IN',
              )} before continuing.`
            : 'Your available wallet balance is zero or negative. Add enough money to bring your available balance above zero before using services.'
        : isUnderReview
        ? 'Your wallet verification is under review. You can use services once your wallet is activated.'
        : needsDocuments
        ? 'Upload your verification documents to complete wallet activation before using services.'
        : 'Your wallet is not active yet. Complete wallet activation to start using services.';

    useEffect(() => {
        if (!cannotAccessWallet || !wallet) closeModal();
    }, [cannotAccessWallet, wallet, closeModal]);

    return (
        <ActionModal
            isModalVisible={visible && cannotAccessWallet}
            setIsModalVisible={closeModal}
            onCloseModal={closeModal}
            header={header}
            isModalCenter
        >
            <View style={styles.content}>
                <View style={[styles.icon, !isBlocked && styles.pendingIcon]}>
                    {needsTopUp ? (
                        <WalletIcon
                            {...IconProps(30)}
                            fill={colors.np_orange}
                        />
                    ) : (
                        <LockIcon
                            {...IconProps(30)}
                            fill={
                                isBlocked ? colors.np_error : colors.np_orange
                            }
                        />
                    )}
                </View>
                <Text style={styles.title}>
                    {needsTopUp
                        ? 'Add money to continue'
                        : 'Services are unavailable'}
                </Text>
                <Text style={styles.description}>{description}</Text>
                <Button
                    title={
                        isBlocked
                            ? 'Contact Us'
                            : needsTopUp
                            ? 'Add Money'
                            : 'Go to Wallet'
                    }
                    onPress={() => {
                        closeModal();
                        if (isBlocked) {
                            navigate('ContactUsScreen');
                        } else if (needsTopUp) {
                            navigate('WalletOptionsScreen', {
                                type: 'ADD_MONEY',
                            });
                        } else {
                            navigate('WalletScreen');
                        }
                    }}
                />
            </View>
        </ActionModal>
    );
};

const styles = StyleSheet.create({
    pendingIcon: {
        backgroundColor: colors.np_orange + '12',
        borderColor: colors.np_orange + '30',
    },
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
