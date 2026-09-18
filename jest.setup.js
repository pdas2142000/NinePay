jest.mock('@svgs/angle-right.svg', () => 'SvgMock');

jest.mock('react-native-device-info', () =>
    require('react-native-device-info/jest/react-native-device-info-mock'),
);

jest.mock('react-native-config', () => ({}));

jest.mock('@eabdullazyanov/react-native-sms-user-consent', () => ({
    retrieveVerificationCode: jest.fn(),
    startSmsHandling: jest.fn(),
}));

jest.mock('@react-native-firebase/messaging', () => {
    const messaging = () => ({
        deleteToken: jest.fn().mockResolvedValue(undefined),
        getToken: jest.fn().mockResolvedValue('test-token'),
        onMessage: jest.fn(() => jest.fn()),
        requestPermission: jest.fn().mockResolvedValue(1),
        setBackgroundMessageHandler: jest.fn(),
    });
    messaging.AuthorizationStatus = { AUTHORIZED: 1, PROVISIONAL: 2 };
    return messaging;
});

jest.mock('@react-native-firebase/crashlytics', () => () => ({
    log: jest.fn(),
    recordError: jest.fn(),
    setAttributes: jest.fn(),
    setCrashlyticsCollectionEnabled: jest.fn(),
}));

jest.mock('react-native-worklets', () =>
    require('react-native-worklets/src/mock'),
);

jest.mock('react-native-reanimated', () =>
    require('react-native-reanimated/mock'),
);
