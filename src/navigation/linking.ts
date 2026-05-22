import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from './navigationService';

export const linking: LinkingOptions<RootStackParamList> = {
    prefixes: ['https://ninepay-deeplinking.vercel.app/'],
    config: {
        screens: {
            LoginScreen: 'login',
            BottomNavigation: {
                screens: {
                    WalletScreen: 'wallet',
                    ProfileScreen: 'profile',
                    HistoryScreen: 'history',
                    ServicesScreen: 'services',
                },
            },
        },
    },
};
