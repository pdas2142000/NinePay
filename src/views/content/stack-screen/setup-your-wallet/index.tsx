/**React Imports */
import { View, ScrollView } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import SetupYourWalletForm from './SetupYourWalletForm';

/**Components */
import AnimateView from '../../../../components/animate-view/AnimateView';
import Header from '../../../../components/header/Header';
import WalletDocument from './WalletDocument';
import useSetupYourWallet from '../../../../viewmodels/content-viewmodels/useSetupYourWallet';

/**Main Export */
const SetupYourWallet: React.FC = () => {
    const walletHook = useSetupYourWallet();

    const { isWalletFormFill, headerContent } = walletHook;

    console.log('isWalletFormFill', isWalletFormFill);
    return (
        <View style={styles.np_container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.np_scroll_view}
            >
                <View style={styles.np_content}>
                    <AnimateView
                        {...{
                            translateY: -20,
                            duration: 450,
                            delay: 100,
                        }}
                    >
                        <Header {...headerContent} />
                    </AnimateView>
                    {isWalletFormFill ? (
                        <AnimateView
                            {...{
                                delay: 250,
                            }}
                        >
                            <WalletDocument />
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
