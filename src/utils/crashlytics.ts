import crashlytics from '@react-native-firebase/crashlytics';

const rejectionTracking = require('promise/setimmediate/rejection-tracking');

export const initializeCrashlytics = () => {
    // 1. Force enable Crashlytics collection
    crashlytics().setCrashlyticsCollectionEnabled(true);

    // 2. Catch all JS crashes globally
    const defaultHandler = ErrorUtils.getGlobalHandler();

    ErrorUtils.setGlobalHandler((error, isFatal) => {
        // Set attributes FIRST so they are attached to this specific snapshot
        crashlytics().setAttributes({
            fatal: String(isFatal),
        });

        // Record the error to Crashlytics
        crashlytics().recordError(error);

        // Continue with the native React Native crash behavior
        defaultHandler?.(error, isFatal);
    });

    // 3. Catch unhandled async promise errors globally
    rejectionTracking.enable({
        allRejections: true,
        onUnhandled: (_id: number, error: Error) => {
            // Log breadcrumb context before sending the error
            crashlytics().log('Captured via global unhandled promise tracker');
            crashlytics().recordError(error);
        },
    });
};
