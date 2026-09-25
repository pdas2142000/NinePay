import {
    startSmsHandling,
    retrieveVerificationCode,
} from '@eabdullazyanov/react-native-sms-user-consent';
import React from 'react';
import { act, create } from 'react-test-renderer';
import useLoginViewModel from '../src/features/auth/login-screen/viewmodel/useLoginViewModel';

const mockMutate = jest.fn();
const mockSetAuthData = jest.fn();
const mockClear = jest.fn();
const mockLogin = jest.fn().mockResolvedValue(undefined);
const mockNavigate = jest.fn();
const mockToast = jest.fn();
jest.mock('@hookform/resolvers/yup', () => ({ yupResolver: jest.fn() }));
jest.mock('../src/features/auth/login-screen/schema/login.schema', () => ({
    LoginSchema: {},
}));
jest.mock('react-hook-form', () => ({
    useForm: () => ({
        control: {},
        handleSubmit: (fn: unknown) => fn,
        watch: jest.fn(),
    }),
}));
jest.mock('../src/features/auth/login-screen/api/login.query', () => ({
    useLoginUserQuery: () => ({ mutate: mockMutate, isPending: false }),
}));
jest.mock('@store/auth-otp/authOtp.selector', () => ({
    useAuthOtp: () => ({
        setAuthData: mockSetAuthData,
        clearAuthData: mockClear,
    }),
}));
jest.mock('@store/auth-session/authSession.selector', () => ({
    useAuth: () => ({ login: mockLogin }),
}));
jest.mock('@store/toast/toast.selector', () => ({
    useToast: () => ({ showToast: mockToast }),
}));
jest.mock('@navigation/navigationService', () => ({
    navigate: (...args: unknown[]) => mockNavigate(...args),
}));

let vm: ReturnType<typeof useLoginViewModel>;
let root: ReturnType<typeof create>;
const Harness = () => {
    vm = useLoginViewModel();
    return null;
};
beforeEach(async () => {
    jest.clearAllMocks();
    await act(async () => {
        root = create(React.createElement(Harness));
    });
});
afterEach(async () => {
    await act(async () => root.unmount());
});
const submit = async (password = 'Nine@TestPassword') => {
    await act(async () => {
        await vm.onSubmit({ userId: 'retailer', password });
    });
    return mockMutate.mock.calls[0][1];
};
it.each(['Nine@TestPassword', 'AnotherPassword'])(
    'opens OTP only after a session arrives for %s',
    async (password) => {
        const callbacks = await submit(password);
        expect(vm.otpModal).toBe(false);
        await act(async () =>
            callbacks.onSuccess({
                username: 'RETAILER',
                session: 'challenge',
                status: 'OTP_REQUIRED',
            }),
        );
        expect(vm.otpModal).toBe(true);
        expect(mockSetAuthData).toHaveBeenCalledWith(
            expect.objectContaining({ sessionId: 'challenge' }),
        );
        expect(mockLogin).not.toHaveBeenCalled();
    },
);
it('routes a forced change without opening OTP', async () => {
    const callbacks = await submit();
    await act(async () =>
        callbacks.onSuccess({
            username: 'RETAILER',
            session: 'challenge',
            status: 'FORCE_PASSWORD_CHANGE',
        }),
    );
    expect(vm.otpModal).toBe(false);
    expect(mockNavigate).toHaveBeenCalledWith('ChangePasswordScreen', {
        isFourcedPassword: true,
    });
});
it('establishes the session when the server returns a token', async () => {
    const callbacks = await submit();
    const response = { accessToken: 'server-token' };
    await act(async () => callbacks.onSuccess(response));
    expect(mockLogin).toHaveBeenCalledWith({
        token: 'server-token',
        user: response,
    });
    expect(vm.otpModal).toBe(false);
});
it('does not call an incomplete response a successful login', async () => {
    const callbacks = await submit();
    await act(async () => callbacks.onSuccess({ status: 'SUCCESS' }));
    expect(mockLogin).not.toHaveBeenCalled();
    expect(vm.otpModal).toBe(false);
    expect(mockToast).toHaveBeenLastCalledWith('error', expect.any(String));
});
it('blocks overlapping submits and allows retry after a failure', async () => {
    const callbacks = await submit();
    await act(async () =>
        vm.onSubmit({ userId: 'retailer', password: 'password' }),
    );
    expect(mockMutate).toHaveBeenCalledTimes(1);
    await act(async () => callbacks.onError({ message: 'Failed' }));
    await act(async () =>
        vm.onSubmit({ userId: 'retailer', password: 'password' }),
    );
    expect(mockMutate).toHaveBeenCalledTimes(2);
});

it('starts consent before login and buffers an OTP received before the response', async () => {
    (retrieveVerificationCode as jest.Mock).mockReturnValue('123456');
    const callbacks = await submit();
    expect(
        (startSmsHandling as jest.Mock).mock.invocationCallOrder[0],
    ).toBeLessThan(mockMutate.mock.invocationCallOrder[0]);
    const receive = (startSmsHandling as jest.Mock).mock.calls[0][0];
    await act(async () => receive({ sms: 'Code 123456' }));
    expect(vm.receivedOtp).toBe('123456');
    expect(vm.otpModal).toBe(false);
    await act(async () =>
        callbacks.onSuccess({ username: 'RETAILER', session: 'challenge' }),
    );
    expect(vm.otpModal).toBe(true);
    expect(vm.receivedOtp).toBe('123456');
});
it('opens manual OTP entry even if consent cannot start', async () => {
    (startSmsHandling as jest.Mock).mockImplementationOnce(() => {
        throw new Error('Unavailable');
    });
    const callbacks = await submit();
    await act(async () =>
        callbacks.onSuccess({ username: 'RETAILER', session: 'challenge' }),
    );
    expect(vm.otpModal).toBe(true);
    expect(vm.receivedOtp).toBe('');
});
it('stops consent when the modal closes and ignores late SMS callbacks', async () => {
    const stop = jest.fn();
    (startSmsHandling as jest.Mock).mockReturnValueOnce(stop);
    const callbacks = await submit();
    const receive = (startSmsHandling as jest.Mock).mock.calls[0][0];
    await act(async () =>
        callbacks.onSuccess({ username: 'RETAILER', session: 'challenge' }),
    );
    await act(async () => vm.onModalClose());
    expect(stop).toHaveBeenCalledTimes(1);
    await act(async () => receive({ sms: 'Code 123456' }));
    expect(vm.receivedOtp).toBe('');
});
