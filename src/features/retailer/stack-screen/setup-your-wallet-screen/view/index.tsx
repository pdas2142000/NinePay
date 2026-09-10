/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import SetupYourWalletForm from './SetupYourWalletForm';
import WalletDocument from './WalletDocument';
import useSetupYourWalletViewModel from '../viewmodel/useSetupYourWalletViewModel';

/**Components */
import Button from '@comp/button';
import { ContentLayout } from '@layout';
import NoticeCard from '@comp/notice-card';

/**Icons */
import WalletIcon from '@svgs/wallet.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { SetupYourWalletStyles as styles } from './styles';

const SetupYourWalletScreen: React.FC = () => {
    const walletHook = useSetupYourWalletViewModel();
    const {
        isWalletFormFill,
        headerContent,
        gstin,
        scrollRef,
        onScroll,
        scrollY,
        WalletSubmissionId,
        handleOpenGstModal,
        isBankVerified,
        isAddressLoading,
    } = walletHook;

    return (
        <>
            <ContentLayout
                {...{
                    screenName:
                        headerContent?.type === 'SETUP_YOUR_WALLET'
                            ? 'Set Up Your Wallet'
                            : 'Upload Documents',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    isScreenBack: true,
                }}
            >
                <View style={styles.np_content}>
                    <NoticeCard
                        title={
                            headerContent.type === 'SETUP_YOUR_WALLET'
                                ? 'Wallet activation'
                                : 'Required documents'
                        }
                        description={
                            headerContent.type === 'SETUP_YOUR_WALLET'
                                ? 'Complete the details below to request wallet activation.'
                                : 'Upload the required documents to complete your activation request.'
                        }
                        icon={
                            <WalletIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        }
                        style={styles.np_info_header}
                    />
                    {isWalletFormFill ? (
                        <WalletDocument
                            {...{
                                WalletSubmissionId,
                                gstin,
                                shopPhotoLocation: walletHook.shopPhotoLocation,
                            }}
                        />
                    ) : (
                        <SetupYourWalletForm {...walletHook} />
                    )}
                </View>
            </ContentLayout>
            {!isWalletFormFill && isBankVerified && (
                <View style={styles.np_sticky_button_container}>
                    <Button
                        {...{
                            title: 'Next',
                            onPress: handleOpenGstModal,
                            loading: false,
                            disabled: isAddressLoading,
                        }}
                    />
                </View>
            )}
        </>
    );
};

export default SetupYourWalletScreen;
