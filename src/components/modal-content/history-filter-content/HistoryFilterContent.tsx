/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryFilterContentStyles as styles } from './styles';
import { HistoryFilterBuilder } from '../../../components/forms/core/form-builders';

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
    filterData,
}) => {
    const { control, onSubmit } = useHistoryFilterContentViewModel({
        setFilterData,
        setFilterModal,
        filterData,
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
