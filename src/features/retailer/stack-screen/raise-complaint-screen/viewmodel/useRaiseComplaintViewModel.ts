/**Library */
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Context */
import { useToast } from '@store/toast/toast.selector';

/**Local Imports */
import type { RaiseComplaintFormValues } from '../model/raiseComplaint.model';
import { RaiseComplaintSchema } from '../schema/raiseComplaint.schema';

const useRaiseComplaintViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { showToast } = useToast();
    const { control, handleSubmit } = useForm<RaiseComplaintFormValues>({
        resolver: yupResolver(RaiseComplaintSchema),
        mode: 'onChange',
        defaultValues: {
            complaint_type: 'Transaction',
            transaction_ref_id: '',
            complaint_disposition: '',
            complaint_description: '',
        },
    });

    const onSubmit = handleSubmit((data: any) => {
        console.log('Complaint object', data);
        showToast('info', 'Complaint submission service is not connected yet.');
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
        control,
        onSubmit,
    };
};

export default useRaiseComplaintViewModel;
