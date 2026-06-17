import { useForm } from 'react-hook-form';
import { TrackRequestFilterContentProps } from '../../../models/content-models/track-request/trackRequest.model';

const useTrackRequestFilterViewModel = ({
    setFilterData,
    setFilterModal,
}: TrackRequestFilterContentProps) => {
    const { control, handleSubmit, reset } = useForm();

    const onSubmit = handleSubmit((data) => {
        console.log('object', data);
        setFilterData((prev) => ({
            // Keep existing filter values
            ...prev,

            // Store selected date range
            startDate: data.select_date?.startDate || null,
            endDate: data.select_date?.endDate || null,

            // Store transaction status and type
            status: data.status || null,
            category: data.category || null,
        }));
        setFilterModal(false);

        // Reset form fields
        reset();
    });
    return {
        control,
        onSubmit,
    };
};

export default useTrackRequestFilterViewModel;
