import DeviceInfo from 'react-native-device-info';
import { config } from '../../config/config';

const UAT_PORTS = {
    // onboard: '8080',
    onboard: '8081',
    wallet: '8086',
};

// console.log('config?.API_URL', config?.API_URL);

const isUat = DeviceInfo.getBundleId() === 'com.ninepayuat';

export const getBaseUrl = (service: keyof typeof UAT_PORTS) => {
    if (isUat) {
        return `${config?.API_URL}:${UAT_PORTS[service]}`;
    }

    return `${config?.API_URL}/${service}`;
};
