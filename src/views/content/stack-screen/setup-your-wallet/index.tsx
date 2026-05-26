/**React Imports */
import { View, ScrollView } from 'react-native';
import React, { useCallback, useEffect, useRef } from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import SetupYourWalletForm from './SetupYourWalletForm';

/**Components */
import AnimateView from '../../../../components/animate-view/AnimateView';
import Header from '../../../../components/header/Header';
import WalletDocument from './WalletDocument';
import useSetupYourWallet from '../../../../viewmodels/content-viewmodels/useSetupYourWallet';
import { useFocusEffect } from '@react-navigation/native';

/**Main Export */
const SetupYourWallet: React.FC = () => {
    const walletHook = useSetupYourWallet();

    const { isWalletFormFill, headerContent, fetchLocation } = walletHook;
    const scrollRef = useRef<ScrollView>(null);

    useFocusEffect(
        useCallback(() => {
            fetchLocation();
        }, [fetchLocation]),
    );

    useEffect(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated: false,
        });
    }, [isWalletFormFill]);

    return (
        <View style={styles.np_container}>
            <ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.np_scroll_view}
            >
                <View style={styles.np_content}>
                    <Header {...headerContent} />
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
