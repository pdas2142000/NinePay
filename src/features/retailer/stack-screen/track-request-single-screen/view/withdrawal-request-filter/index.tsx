import React from 'react';
import { View } from 'react-native';

import Button from '@comp/button';
import { DateInputForm } from '@formFields';

import { WithdrawalRequestFilterBuilder } from '../../builder/withdrawal-request-filter.builder';
import type { WithdrawalRequestFilterProps } from '../../model/trackRequestSingle.model';
import useWithdrawalRequestFilterViewModel from '../../viewmodel/useWithdrawalRequestFilterViewModel';
import { TrackRequestSingleScreenStyles as styles } from '../styles';

const WithdrawalRequestFilter: React.FC<WithdrawalRequestFilterProps> = (
    props,
) => {
    const { control, onSubmit } = useWithdrawalRequestFilterViewModel(props);

    return (
        <View style={styles.np_filter_container}>
            {WithdrawalRequestFilterBuilder(control).map((item) => (
                <DateInputForm key={item.name} {...item} />
            ))}
            <Button title="Submit" onPress={onSubmit} />
        </View>
    );
};

export default WithdrawalRequestFilter;
