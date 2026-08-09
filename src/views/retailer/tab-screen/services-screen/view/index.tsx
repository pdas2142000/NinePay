import { View } from 'react-native';
import React from 'react';
import { ServicesScreenStyles as styles } from './styles';
import ContentLayout from '@layout/content-layout/ContentLayout';
import WorkInProgress from '@comp/work_in-progress/WorkInProgress';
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
