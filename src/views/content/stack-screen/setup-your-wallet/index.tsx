/**React Imports */
import { View, ScrollView } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import SetupYourWalletForm from './SetupYourWalletForm';

/**Components */
import AnimateView from '../../../../components/animate-view/AnimateView';
import Header from '../../../../components/header/Header';

/**Main Export */
const SetupYourWallet: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.np_scroll_view}
            >
                <View style={styles.np_content}>
                    <AnimateView translateY={-20} duration={450} delay={100}>
                        <Header
                            {...{
                                title: 'Set up your wallet',
                                subText:
                                    'Complete the form below to request activation of your wallet account.',
                            }}
                        />
                    </AnimateView>
                    <SetupYourWalletForm />
                </View>
            </ScrollView>
        </View>
    );
};

export default SetupYourWallet;
