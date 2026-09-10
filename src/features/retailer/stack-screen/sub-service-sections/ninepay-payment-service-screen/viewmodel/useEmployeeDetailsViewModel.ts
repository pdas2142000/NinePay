/**Libraries */
import { useForm } from 'react-hook-form';

/**Hooks */
import { useToast } from '@store/toast/toast.selector';
import { usePaymentServiceStore } from '@store/payment-service/paymentService.store';

const useEmployeeDetailsViewModel = () => {
    const { showToast } = useToast();

    /**Form */
    const { control, handleSubmit } = useForm({
        defaultValues: { employeeIdentifier: '' },
    });

    const employeeData = usePaymentServiceStore((state) => state.employee);

    /**Handlers */
    const onGetEmployeeDetails = handleSubmit(({ employeeIdentifier }) => {
        usePaymentServiceStore.getState().setEmployee({
            identifier: employeeIdentifier.trim(),
            name: 'Rohit Kumar',
            employeeId: 'EMP1023',
            phoneNumber: '+91 98765 43210',
            role: 'Cash Collection Executive',
            department: 'Operations',
            branch: 'Kolkata - Main Branch',
        });
        showToast('info', 'Sample employee details loaded.');
    });

    const onContinue = () => {
        if (!employeeData) {
            showToast('info', 'Get employee details before continuing.');
            return;
        }
        usePaymentServiceStore.getState().nextStep();
    };

    return { control, onGetEmployeeDetails, employeeData, onContinue };
};

export default useEmployeeDetailsViewModel;
