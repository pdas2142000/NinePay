/**Libraries */
import { useForm } from 'react-hook-form';

/**Hooks */
import { useToast } from '@store/toast/toast.selector';

const useEmployeeDetailsViewModel = () => {
    const { showToast } = useToast();

    /**Form */
    const { control, handleSubmit } = useForm({
        defaultValues: { employeeIdentifier: '' },
    });

    /**Handlers */
    const onGetEmployeeDetails = handleSubmit(() => {
        showToast('info', 'Employee details lookup is not available yet.');
    });

    return { control, onGetEmployeeDetails };
};

export default useEmployeeDetailsViewModel;
