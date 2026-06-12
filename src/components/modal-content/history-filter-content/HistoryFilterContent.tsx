/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryFilterContentStyles as styles } from './styles';
import { HistoryFilterBuilder } from '../../../components/forms/core/form-builders';

/**Liabary */
import { useForm } from 'react-hook-form';

/**Components */
import DropdownForm from '../../../components/forms/fields/dropdown-form/DropdownForm';
import DateInputForm from '../../../components/forms/fields/date-input-form/DateInputForm';
import { InputForm } from '../../../components/forms/fields';
import Button from '@comp/button/Button';
import useHistoryFilterContentViewModel from '../../../viewmodels/content-viewmodels/history/useHistoryFilterContentViewModel';
import { HistoryFilterContentProps } from '../../../models/content-models/history/history.modal';

const HistoryFilterContent: React.FC<HistoryFilterContentProps> = ({
    setFilterData,
    setFilterModal,
}) => {
    const {} = useHistoryFilterContentViewModel();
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
    return (
        <View style={styles.np_container}>
            {HistoryFilterBuilder(control).map((item, index) => {
                if (item.type === 'dropdown') {
                    return <DropdownForm key={index} {...item} />;
                }
                if (item.type === 'date') {
                    return <DateInputForm key={index} {...item} />;
                }
                if (item.type === 'text' || item.type === 'textarea') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <Button
                {...{
                    title: 'Submit',
                    onPress: onSubmit,
                    loading: false,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default HistoryFilterContent;
