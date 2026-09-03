import React from 'react';
import { View } from 'react-native';

import Button from '@comp/button';
import { DateInputForm, DropdownForm } from '@formFields';

import { SupportRequestFilterBuilder } from '../../builder/support-request-filter.builder';
import type { SupportRequestFilterProps } from '../../model/trackRequestSingle.model';
import useSupportRequestFilterViewModel from '../../viewmodel/useSupportRequestFilterViewModel';
import { TrackRequestSingleScreenStyles as styles } from '../styles';

const SupportRequestFilter: React.FC<SupportRequestFilterProps> = (props) => {
    const { control, onSubmit } = useSupportRequestFilterViewModel(props);

    return (
        <View style={styles.np_filter_container}>
            {SupportRequestFilterBuilder(control).map((item) =>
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

export default SupportRequestFilter;
