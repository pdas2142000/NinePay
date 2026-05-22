import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from './navigationService';

export const linking: LinkingOptions<RootStackParamList> = {
    prefixes: ['https://ninepay.in'],
    config: {
        screens: {
            LoginScreen: 'Login',
        },
    },
};

// https://ninepay.in/.well-known/assetlinks.json // Asset Link in website

