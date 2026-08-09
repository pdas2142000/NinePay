/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../src/App';

jest.mock('../src/navigation/stack-navigation', () => () => null);
jest.mock('../src/components/common/app-toast/AppToast', () => () => null);
jest.mock('../src/views/onboarding/network-error-screen/view', () => () => null);
jest.mock('../src/utils/crashlytics', () => ({
  initializeCrashlytics: jest.fn(),
}));
jest.mock('@viewmodels/useAppViewModel', () => ({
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
