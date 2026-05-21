import { ScrollView, View } from 'react-native';
import React from 'react';
import { WalletScreenStyles as styles } from './styles';
import WalletInfoCard from './wallet-info-card/WalletInfoCard';
import AnimateView from '../../../../components/animate-view/AnimateView';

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
                </View>
            </ScrollView>
        </View>
    );
};

export default WalletScreen;
