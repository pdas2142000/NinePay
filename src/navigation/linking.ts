import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from './navigationService';

export const linking: LinkingOptions<RootStackParamList> = {
    prefixes: ['https://uat-b2b.ninepay.in'],
    config: {
        screens: {
            LoginScreen: 'sign-in',
            BottomNavigation: {
                screens: {
                    WalletScreen: 'wallet',
                    ProfileScreen: 'profile',
                    HistoryScreen: 'history',
                    ServicesScreen: 'services',
                },
            },
            PaymentStatusScreen: 'airpay-payment-status',
        },
    },
};
