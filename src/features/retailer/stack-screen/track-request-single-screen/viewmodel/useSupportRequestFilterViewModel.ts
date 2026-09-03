import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import type { SupportRequestFilterProps } from '../model/trackRequestSingle.model';

const useSupportRequestFilterViewModel = ({
    filterData,
    setFilterData,
    setFilterModal,
}: SupportRequestFilterProps) => {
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
        setValue('status', filterData.status || '');
        setValue('category', filterData.category || '');
    }, [filterData, setValue]);

    const onSubmit = handleSubmit((data) => {
        setFilterData({
            startDate: data.select_date?.startDate || null,
            endDate: data.select_date?.endDate || null,
            status: data.status || null,
            category: data.category || null,
        });
        setFilterModal(false);
    });

    return { control, onSubmit };
};

export default useSupportRequestFilterViewModel;
