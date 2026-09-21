import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { TouchableOpacity } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import useVerificationViewModel from '../src/features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/viewmodel/useVerificationViewModel';

const mockVerifyOtp = jest.fn(() =>
    Promise.resolve({
        message: 'OTP verified successfully',
        cmsTxnId: 'cms-txn-123',
    }),
);

const mockStore = {
    step: 4,
    review: {
        employee: {
            activeImageUrl: '',
            clientCode: 'CLIENT-001',
            clientId: 'client-123',
            clientName: 'Test Client',
            companyCode: 'CMP-1',
            companyName: 'NinePay',
            createdAt: '2024-01-01',
            districtName: 'Delhi',
            email: 'test@example.com',
            fullAddress: 'Test Street',
            mobileNumber: '9876543210',
            pincode: '110001',
            remark: '',
            shopName: 'Shop 1',
            stateName: 'Delhi',
            status: 'ACTIVE',
            updatedAt: '2024-01-02',
        },
        denominations: [
            { value: 500, count: 1 },
            { value: 200, count: 1 },
        ],
        total: 700,
        depositAmount: 700,
    },
    verification: {
        status: 'pending',
        clientId: 'client-123',
        clientCode: 'CLIENT-001',
        mobileNumber: '9876543210',
        requestId: 'req-123',
        message: 'OTP sent successfully',
    },
    reset: jest.fn(),
};

const mockNavigateReplace = jest.fn();

jest.mock('@store/toast/toast.selector', () => ({
    useToast: () => ({
        showToast: jest.fn(),
    }),
}));

jest.mock('@navigation/navigationService', () => ({
    navigationRef: { isReady: () => true },
    replace: (...args: unknown[]) => mockNavigateReplace(...args),
}));

jest.mock('@store/auth-session/authSession.selector', () => ({
    useAuth: () => ({ userId: 'retailer-456' }),
}));

jest.mock(
    '../src/features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/api/paymentService.api',
    () => ({
        verifyOtp: (...args: unknown[]) => mockVerifyOtp(...args),
    }),
);

jest.mock('@store/payment-service/paymentService.store', () => ({
    usePaymentServiceStore: Object.assign(
        (selector: (state: typeof mockStore) => unknown) => selector(mockStore),
        { getState: () => mockStore },
    ),
}));

const queryClient = new QueryClient();

const TestHarness = () => {
    const { onChangeOtp, onVerify } = useVerificationViewModel();
    return (
        <>
            <TouchableOpacity onPress={() => onChangeOtp('123456')} />
            <TouchableOpacity onPress={onVerify} />
        </>
    );
};

const renderHarness = () =>
    renderer.create(
        <QueryClientProvider client={queryClient}>
            <TestHarness />
        </QueryClientProvider>,
    );

test('verify OTP submits the wallet payload and routes to TrackDetails on success', async () => {
    let component: renderer.ReactTestRenderer;

    await act(async () => {
        component = renderHarness();
    });

    await act(async () => {
        component!.root.findAllByType(TouchableOpacity)[0].props.onPress();
    });

    await act(async () => {
        component!.root.findAllByType(TouchableOpacity)[1].props.onPress();
    });

    expect(mockVerifyOtp).toHaveBeenCalledWith(
        expect.objectContaining({
            clientId: 'client-123',
            retailerId: 'retailer-456',
            otp: '123456',
            requestId: 'req-123',
            cashAmount: 700,
            denominationJson: expect.objectContaining({
                '500': 1,
                '200': 1,
                '100': 0,
                '50': 0,
                '20': 0,
                '10': 0,
                '5': 0,
                '2': 0,
                '1': 0,
            }),
        }),
    );

    expect(mockNavigateReplace).toHaveBeenCalledWith(
        'ThankYouScreen',
        expect.objectContaining({
            type: 'payment-service',
            buttonName: 'Track Status',
        }),
    );

    const thankYouParams = mockNavigateReplace.mock.calls[0][1];
    thankYouParams.onNavigate();

    expect(mockNavigateReplace).toHaveBeenLastCalledWith(
        'TrackDetailsScreen',
        expect.objectContaining({
            id: 'cms-txn-123',
            type: 'PAYMENT_REQUEST',
            backToProfile: true,
        }),
    );
});
