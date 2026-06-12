import { View } from 'react-native';
import React from 'react';
import { HistoryFilterContentStyles as styles } from './styles';
import { HistoryFilterBuilder } from '../../../components/forms/core/form-builders';
import { useForm } from 'react-hook-form';
import DropdownForm from '../../../components/forms/fields/dropdown-form/DropdownForm';
import DateInputForm from '../../../components/forms/fields/date-input-form/DateInputForm';
import { InputForm } from '../../../components/forms/fields';

const HistoryFilterContent: React.FC = () => {
    const { control, handleSubmit } = useForm();
    const onSubmit = handleSubmit((data) => console.log(data));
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
        </View>
    );
};

export default HistoryFilterContent;
