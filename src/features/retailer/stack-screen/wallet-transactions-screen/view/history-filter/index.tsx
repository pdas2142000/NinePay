/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryFilterBuilder } from '../../builder/history-filter.builder';
import useHistoryFilterContentViewModel from '../../viewmodel/useHistoryFilterContentViewModel';
import { HistoryFilterContentProps } from '@features/retailer/stack-screen/wallet-transactions-screen/model/historyFilter.model';

/**Components */
import { DateInputForm, DropdownForm, InputForm } from '@formFields';
import Button from '@comp/button';

/**Styles */
import { HistoryFilterContentStyles as styles } from './styles';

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
