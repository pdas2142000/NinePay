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

    /**Handlers */
    const onGetEmployeeDetails = handleSubmit(({ employeeIdentifier }) => {
        usePaymentServiceStore.getState().setEmployee({
            identifier: employeeIdentifier.trim(),
            name: 'Rohit Kumar',
            employeeId: 'EMP1023',
        });
        showToast('info', 'Sample employee details loaded.');
    });

    return { control, onGetEmployeeDetails };
};

export default useEmployeeDetailsViewModel;
