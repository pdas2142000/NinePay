import { View } from 'react-native';
import React from 'react';
import { TopupListScreenStyles as styles } from './styles';
import { TopupFilterContentProps } from '../model/topupList.model';
import useTopupFilterViewModel from '../viewmodel/useTopupFilterViewModel';
import { TopupFilterBuilder } from '../builder/topup-filter.builder';
import DropdownForm from '@formsField/dropdown-form/DropdownForm';
import DateInputForm from '@formsField/date-input-form/DateInputForm';
import { InputForm } from '@formsField/index';
import Button from '@comp/button/Button';

const TopupFilter: React.FC<TopupFilterContentProps> = ({
    setFilterData,
    setFilterModal,
    filterData,
}) => {
    const { control, onSubmit } = useTopupFilterViewModel({
        setFilterData,
        setFilterModal,
        filterData,
    });
    return (
        <View style={styles.np_filter_container}>
            {TopupFilterBuilder(control).map((item, index) => {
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

export default TopupFilter;
