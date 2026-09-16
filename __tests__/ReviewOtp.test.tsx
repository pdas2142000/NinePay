import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { TouchableOpacity } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import useReviewViewModel from '../src/features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/viewmodel/useReviewViewModel';
import { sendOtp } from '../src/features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/api/paymentService.api';

const mockStore = {
    step: 3,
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
        denominations: [{ value: 10, count: 1 }],
        total: 10,
        depositAmount: 10,
    },
    verification: null,
    nextStep: jest.fn(),
    setVerification: jest.fn(),
};

jest.mock('@store/toast/toast.selector', () => ({
    useToast: () => ({
        showToast: jest.fn(),
    }),
}));

jest.mock(
    '../src/features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/api/paymentService.api',
    () => ({
        sendOtp: jest.fn(() =>
            Promise.resolve({
                clientId: 'client-123',
                clientCode: 'CLIENT-001',
                mobileNumber: '9876543210',
                requestId: 'req-123',
                message: 'OTP sent successfully',
            }),
        ),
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
    const { onSendOtp } = useReviewViewModel();
    return <TouchableOpacity onPress={onSendOtp} />;
};

const renderHarness = () =>
    renderer.create(
        <QueryClientProvider client={queryClient}>
            <TestHarness />
        </QueryClientProvider>,
    );

test('send OTP request is submitted and saved before advancing to verification', async () => {
    let component: renderer.ReactTestRenderer;

    await act(async () => {
        component = renderHarness();
    });

    await act(async () => {
        component!.root.findByType(TouchableOpacity).props.onPress();
    });

    expect(sendOtp).toHaveBeenCalledWith({ clientId: 'client-123' });
    expect(mockStore.setVerification).toHaveBeenCalledWith(
        expect.objectContaining({
            clientId: 'client-123',
            clientCode: 'CLIENT-001',
            requestId: 'req-123',
            status: 'pending',
        }),
    );
    expect(mockStore.nextStep).toHaveBeenCalled();
});
