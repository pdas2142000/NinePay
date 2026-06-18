import { View, Text } from 'react-native';
import React from 'react';
// import { TrackRequestSingleScreenStyles as styles } from './styles';
import { useRoute } from '@react-navigation/native';
import { RouteParams } from '../../../../models/content-models/track-request/TrackRequestSingle.model';

const TrackRequestSingleScreen: React.FC = () => {
    const { params } = useRoute<RouteParams>();
    console.log('params', params?.ticketId);
    return (
        <View>
            <Text>TrackRequestSingleScreen</Text>
        </View>
    );
};

export default TrackRequestSingleScreen;
