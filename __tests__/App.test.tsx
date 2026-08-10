/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App, {isUnsupportedPlatform} from '../src/App';

jest.mock('../src/navigation/stack-navigation', () => () => null);
jest.mock('../src/components/common/app-toast', () => () => null);
jest.mock('../src/features/onboarding/network-error-screen/view', () => () => null);
jest.mock('../src/utils/crashlytics', () => ({
  initializeCrashlytics: jest.fn(),
}));
jest.mock('../src/useAppViewModel', () => ({
  useAppViewModel: () => ({isConnected: true}),
}));

jest.mock('@store/auth-session/authSession.store', () => {
  const store = Object.assign(jest.fn(), {
    getState: () => ({
      restoreSession: jest.fn().mockResolvedValue(undefined),
    }),
  });
  return {useAuthSessionStore: store};
});
jest.mock('@store/biometric/biometric.store', () => {
  const store = Object.assign(jest.fn(), {
    getState: () => ({
      initialize: jest.fn().mockResolvedValue(undefined),
      startAppStateListener: jest.fn(),
      stopAppStateListener: jest.fn(),
    }),
  });
  return {useBiometricStore: store};
});

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

describe('Android version support', () => {
  test('rejects Android versions below Android 10', () => {
    expect(isUnsupportedPlatform('android', 28)).toBe(true);
  });

  test('supports Android 10 and newer', () => {
    expect(isUnsupportedPlatform('android', 29)).toBe(false);
    expect(isUnsupportedPlatform('android', 35)).toBe(false);
  });

  test('does not apply the Android restriction to iOS', () => {
    expect(isUnsupportedPlatform('ios', '18.0')).toBe(false);
  });
});
