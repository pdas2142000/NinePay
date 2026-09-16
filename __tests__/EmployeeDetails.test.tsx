import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { Text } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EmployeeDetails from '../src/features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/view/steps/EmployeeDetails';

const mockStore = {
    employee: null,
    nextStep: jest.fn(),
    setEmployee: jest.fn(),
};

jest.mock('@store/toast/toast.selector', () => ({
    useToast: () => ({
        showToast: jest.fn(),
    }),
}));

jest.mock('@store/payment-service/paymentService.store', () => ({
    usePaymentServiceStore: Object.assign(
        (selector: (state: typeof mockStore) => unknown) => selector(mockStore),
        { getState: () => mockStore },
    ),
}));

const queryClient = new QueryClient();

test('shows mobile number as the default CMS identifier input', () => {
    let component: renderer.ReactTestRenderer;

    act(() => {
        component = renderer.create(
            <QueryClientProvider client={queryClient}>
                <EmployeeDetails />
            </QueryClientProvider>,
        );
    });

    const textValues = component!.root
        .findAllByType(Text)
        .map((node) => node.props.children)
        .flatMap((value) => (Array.isArray(value) ? value : [value]))
        .join(' ');

    expect(textValues).toContain('Mobile Number');
    expect(textValues).not.toContain('Employee ID or Phone Number');

    act(() => {
        component!.unmount();
    });
});
