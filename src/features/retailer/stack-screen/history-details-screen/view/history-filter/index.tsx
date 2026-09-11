/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import Button from '@comp/button';
import { DateInputForm, DropdownForm } from '@formFields';

/**Local Imports */
import { BbpsHistoryFilterBuilder } from '../../builder/history-filter.builder';
import useBbpsHistoryFilterViewModel from '../../viewmodel/useBbpsHistoryFilterViewModel';
import type { BbpsHistoryFilterContentProps } from '../../model/historyDetails.model';

/**Styles */
import { HistoryDetailsScreenStyles as styles } from '../styles';

const BbpsHistoryFilter: React.FC<BbpsHistoryFilterContentProps> = (props) => {
    const { control, onSubmit } = useBbpsHistoryFilterViewModel(props);

    return (
        <View style={styles.np_filter_container}>
            {BbpsHistoryFilterBuilder(control, props.isRecharge)
                .filter(
                    (item) =>
                        !props.isRecharge ||
                        item.name === 'select_date' ||
                        item.name === 'transaction_status',
                )
                .map((item) =>
                    item.type === 'date' ? (
                        <DateInputForm key={item.name} {...item} />
                    ) : (
                        <DropdownForm key={item.name} {...item} />
                    ),
                )}
            <Button title="Submit" onPress={onSubmit} />
        </View>
    );
};

export default BbpsHistoryFilter;
