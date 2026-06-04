/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import SetupYourWalletForm from './SetupYourWalletForm';
import WalletDocument from './WalletDocument';
import useSetupYourWalletViewModels from '../../../../viewmodels/content-viewmodels/useSetupYourWalletViewModels';

/**Components */
import AnimateView from '../../../../components/common/animate-view/AnimateView';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';

/**Main Export */
const SetupYourWalletScreen: React.FC = () => {
    const walletHook = useSetupYourWalletViewModels();
    const {
        isWalletFormFill,
        headerContent,
        gstin,
        scrollRef,
        onScroll,
        scrollY,
        WalletSubmissionId,
    } = walletHook;

    return (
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
                <View style={styles.np_info_header}>
                    {headerContent.type === 'SETUP_YOUR_WALLET' ? (
                        <Text style={styles.np_page_info_text}>
                            Complete the form below to request activation of
                            your wallet account.
                        </Text>
                    ) : (
                        <Text style={styles.np_page_info_text}>
                            Upload the required documents to complete your
                            wallet activation request.
                        </Text>
                    )}
                </View>
                {isWalletFormFill ? (
                    <AnimateView
                        {...{
                            delay: 250,
                        }}
                    >
                        <WalletDocument
                            {...{
                                WalletSubmissionId,
                                gstin,
                            }}
                        />
                    </AnimateView>
                ) : (
                    <AnimateView
                        {...{
                            delay: 250,
                        }}
                    >
                        <SetupYourWalletForm {...walletHook} />
                    </AnimateView>
                )}
            </View>
        </ContentLayout>
    );
};

export default SetupYourWalletScreen;
