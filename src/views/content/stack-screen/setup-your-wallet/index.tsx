/**React Imports */
import { View, ScrollView, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import SetupYourWalletForm from './SetupYourWalletForm';
import WalletDocument from './WalletDocument';
import useSetupYourWalletViewModels from '../../../../viewmodels/content-viewmodels/useSetupYourWalletViewModels';

/**Components */
import Header from '../../../../components/header/Header';
import AnimateView from '../../../../components/animate-view/AnimateView';

/**Main Export */
const SetupYourWallet: React.FC = () => {
    const walletHook = useSetupYourWalletViewModels();

    const { isWalletFormFill, headerContent, gstin, scrollRef } = walletHook;

    return (
        <View style={styles.np_container}>
            <Header {...headerContent} />
            <ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.np_scroll_view}
            >
                <View style={styles.np_content}>
                    <View style={styles.np_info_header} >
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
                            <WalletDocument gstin={gstin} />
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
            </ScrollView>
        </View>
    );
};

export default SetupYourWallet;
