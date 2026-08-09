import { View } from 'react-native';
import React from 'react';
import { TrackRequestFilterContentProps } from '@features/retailer/stack-screen/track-request-screen/model/trackRequestFilter.model';
import useTrackRequestFilterViewModel from './useTrackRequestFilterViewModel';
import { TrackRequestFilterBuilder } from './track-request-filter.builder';
import DropdownForm from '../../../components/forms/fields/dropdown-form/DropdownForm';
import DateInputForm from '../../../components/forms/fields/date-input-form/DateInputForm';
import Button from '@comp/button/Button';

const TrackRequestFiletrContent: React.FC<TrackRequestFilterContentProps> = ({
    setFilterData,
    setFilterModal,
}) => {
    const { control, onSubmit } = useTrackRequestFilterViewModel({
        setFilterData,
        setFilterModal,
    });
    return (
        <View style={{ padding: 16 }}>
            {TrackRequestFilterBuilder(control).map((item, index) => {
                if (item.type === 'dropdown') {
                    return <DropdownForm key={index} {...item} />;
                }
                if (item.type === 'date') {
                    return <DateInputForm key={index} {...item} />;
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

export default TrackRequestFiletrContent;
