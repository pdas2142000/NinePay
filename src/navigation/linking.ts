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

// https://yourdomain.com/.well-known/assetlinks.json // Asset Link in website
// [
//   {
//     "relation": ["delegate_permission/common.handle_all_urls"],
//     "target": {
//       "namespace": "android_app",
//       "package_name": "com.ninepay",
//       "sha256_cert_fingerprints": [
//         "FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C"
//       ]
//     }
//   }
// ]
