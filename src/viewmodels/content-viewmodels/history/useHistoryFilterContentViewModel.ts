import { useForm } from 'react-hook-form';
import { HistoryFilterContentProps } from '../../../models/content-models';

const useHistoryFilterContentViewModel = ({
    setFilterData,
    setFilterModal,
}: HistoryFilterContentProps) => {
    const { control, handleSubmit, reset } = useForm();

    const onSubmit = handleSubmit((data) => {
        // Split selected amount range (example: "10-500")
        // Convert string values into numbers
        const [minAmount, maxAmount] = data.select_amount
            ?.split('-')
            .map(Number) || [null, null];

        setFilterData((prev) => ({
            // Keep existing filter values
            ...prev,

            // Update transaction ID
            txnId: data.txn_id || null,

            // Store amount range
            minAmount,
            maxAmount,

            // Store selected date range
            startDate: data.select_date?.startDate || null,
            endDate: data.select_date?.endDate || null,

            // Store transaction status and type
            txnStatus: data.txn_status || null,
            txnType: data.txn_type || null,
        }));

        // Close filter modal after applying filters
        setFilterModal(false);

        // Reset form fields
        reset();
    });
    return {
        control,
        onSubmit,
    };
};

export default useHistoryFilterContentViewModel;
