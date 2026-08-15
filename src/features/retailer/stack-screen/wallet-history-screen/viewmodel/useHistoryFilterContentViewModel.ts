/**React Imports */
import { useEffect } from 'react';

/**Library */
import { useForm } from 'react-hook-form';

/**Local Import */
import { HistoryFilterContentProps } from '@features/retailer/stack-screen/wallet-history-screen/model/historyFilter.model';

const useHistoryFilterContentViewModel = ({
    setFilterData,
    setFilterModal,
    filterData,
}: HistoryFilterContentProps) => {
    const { control, handleSubmit, setValue } = useForm();

    useEffect(() => {
        setValue('txn_id', filterData?.txnId || '');
        setValue(
            'select_amount',
            filterData?.minAmount && filterData?.maxAmount
                ? `${filterData.minAmount}-${filterData.maxAmount}`
                : '',
        );
        setValue(
            'select_date',
            filterData?.startDate && filterData?.endDate
                ? {
                      startDate: filterData.startDate,
                      endDate: filterData.endDate,
                  }
                : null,
        );
        setValue('txn_status', filterData?.txnStatus || '');
        setValue('txn_type', filterData?.txnType || '');
    }, [filterData, setValue]);

    const onSubmit = handleSubmit((data) => {
        // Split selected amount range (example: "10-500")
        // Convert string values into numbers
        const [minAmount, maxAmount] = data.select_amount
            ? data.select_amount.split('-').map(Number)
            : [null, null];

        setFilterData((prev: any) => ({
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
    });

    return {
        control,
        onSubmit,
    };
};

export default useHistoryFilterContentViewModel;
