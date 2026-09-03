import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import type { WithdrawalRequestFilterProps } from '../model/trackRequestSingle.model';

const useWithdrawalRequestFilterViewModel = ({
    filterData,
    setFilterData,
    setFilterModal,
}: WithdrawalRequestFilterProps) => {
    const { control, handleSubmit, setValue } = useForm();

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
    }, [filterData, setValue]);

    const onSubmit = handleSubmit((data) => {
        setFilterData({
            startDate: data.select_date?.startDate || null,
            endDate: data.select_date?.endDate || null,
        });
        setFilterModal(false);
    });

    return { control, onSubmit };
};

export default useWithdrawalRequestFilterViewModel;
