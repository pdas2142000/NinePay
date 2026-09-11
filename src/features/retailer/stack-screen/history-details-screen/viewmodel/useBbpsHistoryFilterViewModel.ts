/**React Imports */
import { useEffect } from 'react';

/**Library */
import { useForm } from 'react-hook-form';

/**Types */
import type { BbpsHistoryFilterContentProps } from '../model/historyDetails.model';

const useBbpsHistoryFilterViewModel = ({
    filterData,
    setFilterData,
    setFilterModal,
    isRecharge,
}: BbpsHistoryFilterContentProps) => {
    const { control, handleSubmit, setValue } = useForm();

    // Restore submitted filters whenever the modal is opened again.
    useEffect(() => {
        setValue(
            'select_date',
            filterData.startDate && filterData.endDate
                ? {
                      startDate: filterData.startDate,
                      endDate: filterData.endDate,
                  }
                : null,
        );
        setValue('transaction_status', filterData.transactionStatus || '');
        setValue('biller_category', filterData.billerCategory || '');
        setValue('payment_mode', filterData.paymentMode || '');
    }, [filterData, setValue]);

    const onSubmit = handleSubmit((data) => {
        // Store only submitted values. Empty form fields become null and are
        // therefore omitted by the API parameter builder.
        setFilterData({
            startDate: data.select_date?.startDate || null,
            endDate: data.select_date?.endDate || null,
            transactionStatus: data.transaction_status || null,
            billerCategory: isRecharge ? null : data.biller_category || null,
            paymentMode: isRecharge ? null : data.payment_mode || null,
        });
        setFilterModal(false);
    });

    return { control, onSubmit };
};

export default useBbpsHistoryFilterViewModel;
