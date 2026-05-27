import Config from 'react-native-config';

const _config = {
    API_URL: Config.API_URL,
    LOCATION_URL: Config.LOCATION_URL,
    CURRENT_LOCATION_API_KEY: Config.GOOGLE_CURRENT_LOCATION_API_KEY,
};

export const config = Object.freeze(_config);
