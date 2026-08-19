import DeviceInfo from 'react-native-device-info';
import { config } from '@core/config/config';

const UAT_PORTS = {
    onboard: '8080',
    wallet: '8086',
    bbps: '8088',
};

const isUat = DeviceInfo.getBundleId() === 'com.ninepayuat';
export const isApiLocal =
    config?.API_URL?.includes('192.168.') ||
    config?.API_URL?.includes('10.') ||
    config?.API_URL?.includes('localhost');

export const getBaseUrl = (service: keyof typeof UAT_PORTS) => {
    if (isApiLocal) {
        if (isUat) {
            return `${config?.API_URL}:${UAT_PORTS[service]}`;
        }
    }

    return `${config?.API_URL}/${service}`;
};
