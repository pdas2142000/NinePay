import Config from 'react-native-config';

const _config = {
    API_URL: Config.API_URL,
    LOCATION_URL: Config.LOCATION_URL,
};

export const config = Object.freeze(_config);
