/**React Imports */
import { useEffect } from 'react';

/**Library */
import { useForm } from 'react-hook-form';

/**Local Import */
import { TopupFilterContentProps } from '../model/topupList.model';

const useTopupFilterViewModel = ({
    setFilterData,
    setFilterModal,
    filterData,
}: TopupFilterContentProps) => {
    const { control, handleSubmit, setValue } = useForm();

    useEffect(() => {
        setValue(
            'select_date',
            filterData?.startDate && filterData?.endDate
                ? {
                      startDate: filterData.startDate,
                      endDate: filterData.endDate,
                  }
                : null,
        );
        setValue('status', filterData?.status || '');
        setValue('payment_mode', filterData?.paymentMode || '');
    }, [filterData, setValue]);

    const onSubmit = handleSubmit((data) => {
        setFilterData((prev: any) => ({
            ...prev,
            startDate: data.select_date?.startDate || null,
            endDate: data.select_date?.endDate || null,
            status: data.status || null,
            paymentMode: data.payment_mode || null,
        }));

        // Close filter modal after applying filters
        setFilterModal(false);
    });

    return {
        control,
        onSubmit,
    };
};

export default useTopupFilterViewModel;
