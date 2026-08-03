import { View, Text } from 'react-native';
import React from 'react';
import useTrackRequestSingleScreenViewModel from '../viewmodel/useTrackRequestSingleScreenViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { TrackRequestSingleScreenStyles as styles } from './styles';

const TrackRequestSingleScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, screenName } =
        useTrackRequestSingleScreenViewModel();
    return (
        <ContentLayout
            {...{
                screenName: screenName ?? '--',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View>
                <Text>index</Text>
            </View>
        </ContentLayout>
    );
};

export default TrackRequestSingleScreen;
