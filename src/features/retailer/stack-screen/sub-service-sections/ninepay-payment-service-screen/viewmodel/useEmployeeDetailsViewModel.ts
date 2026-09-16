/**Libraries */
import { useForm } from 'react-hook-form';

/**Hooks */
import { useToast } from '@store/toast/toast.selector';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';

const IDENTIFIER_TYPE = {
    MOBILE_NUMBER: 'mobile_number',
    CLIENT_CODE: 'client_code',
} as const;

const useEmployeeDetailsViewModel = () => {
    const { showToast } = useToast();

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
        ({ employeeIdentifier, identifierType }) => {
            const normalizedValue = String(employeeIdentifier ?? '').trim();

            console.log('object', { employeeIdentifier, identifierType });

            if (identifierType === IDENTIFIER_TYPE.MOBILE_NUMBER) {
                if (!/^\d{10}$/.test(normalizedValue)) {
                    showToast('error', 'Enter a valid 10-digit mobile number.');
                    return;
                }
            } else if (!normalizedValue) {
                showToast('error', 'Enter CMS client code.');
                return;
            }

            usePaymentServiceStore.getState().setEmployee({
                identifier: normalizedValue,
                name: 'Rohit Kumar',
                employeeId: 'EMP1023',
                phoneNumber: '+91 98765 43210',
                role: 'Cash Collection Executive',
                department: 'Operations',
                branch: 'Kolkata - Main Branch',
            });
            showToast('info', 'Sample employee details loaded.');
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
        employeeData,
        onContinue,
        selectedIdentifierType,
        identifierType: IDENTIFIER_TYPE,
    };
};

export default useEmployeeDetailsViewModel;
