import { View } from 'react-native';
import React from 'react';
import { TrackRequestFilterContentProps } from '../../../models/content-models/track-request/trackRequest.model';
import useTrackRequestFilterViewModel from '../../../viewmodels/content-viewmodels/track-request/useTrackRequestFilterViewModel';
import { TrackRquestFilterBuilder } from '../../../components/forms/core/form-builders/trackRequestBuilder';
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
            {TrackRquestFilterBuilder(control).map((item, index) => {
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
