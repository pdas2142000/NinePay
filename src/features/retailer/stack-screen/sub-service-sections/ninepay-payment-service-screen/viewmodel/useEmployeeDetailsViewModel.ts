/**Libraries */
import { useState } from 'react';
import { useForm } from 'react-hook-form';

/**Hooks */
import { useToast } from '@store/toast/toast.selector';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';
import { getEmployeeDetails } from '../api/paymentService.api';

const IDENTIFIER_TYPE = {
    MOBILE_NUMBER: 'mobile_number',
    CLIENT_CODE: 'client_code',
} as const;

const useEmployeeDetailsViewModel = () => {
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    /**Form */
    const { control, handleSubmit, watch } = useForm({
        defaultValues: {
            identifierType: IDENTIFIER_TYPE.MOBILE_NUMBER,
            employeeIdentifier: '',
        },
    });

    const selectedIdentifierType = watch('identifierType');
    const employeeData = usePaymentServiceStore((state) => state.employee);

    /**Handlers */
    const onGetEmployeeDetails = handleSubmit(
        async ({ employeeIdentifier, identifierType }) => {
            const normalizedValue = String(employeeIdentifier ?? '').trim();

            if (identifierType === IDENTIFIER_TYPE.MOBILE_NUMBER) {
                if (!/^\d{10}$/.test(normalizedValue)) {
                    showToast('error', 'Enter a valid 10-digit mobile number.');
                    return;
                }
            } else if (!normalizedValue) {
                showToast('error', 'Enter CMS client code.');
                return;
            }

            setIsLoading(true);
            try {
                const employee = await getEmployeeDetails(
                    identifierType === IDENTIFIER_TYPE.MOBILE_NUMBER
                        ? { mobileNumber: normalizedValue }
                        : { clientCode: normalizedValue },
                );
                usePaymentServiceStore.getState().setEmployee({
                    ...employee,
                    identifier: normalizedValue,
                });
            } catch (error: unknown) {
                const message =
                    error && typeof error === 'object' && 'message' in error
                        ? String(error.message)
                        : 'Unable to get CMS client details.';
                showToast('error', message);
            } finally {
                setIsLoading(false);
            }
        },
    );

    const onContinue = () => {
        if (!employeeData) {
            showToast('info', 'Get employee details before continuing.');
            return;
        }
        usePaymentServiceStore.getState().nextStep();
    };

    return {
        control,
        onGetEmployeeDetails,
        isLoading,
        employeeData,
        onContinue,
        selectedIdentifierType,
        identifierType: IDENTIFIER_TYPE,
    };
};

export default useEmployeeDetailsViewModel;
