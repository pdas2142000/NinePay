import { View } from 'react-native';
import React from 'react';
import { ServicesScreenStyles as styles } from './styles';
import { ContentLayout } from '@layout';
import WorkInProgress from '@comp/work-in-progress';
import useServicesViewModel from '../viewmodel/useServicesViewModel';

const ServicesScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useServicesViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Services',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
            }}
        >
            <View style={styles.np_container}>
                <WorkInProgress />
            </View>
        </ContentLayout>
    );
};

export default ServicesScreen;
