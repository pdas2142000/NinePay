/**React Imports */
import { ScrollView, View } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletScreenStyles as styles } from './styles';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';

/**Components */
import AnimateView from '../../../../components/animate-view/AnimateView';
import ServiceCard from './service-cards/ServiceCard';

/**Main Export */
const WalletScreen: React.FC = () => {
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
                        <WalletInfoCard />
                    </AnimateView>
                    <ServiceCard />
                </View>
            </ScrollView>
        </View>
    );
};

export default WalletScreen;
