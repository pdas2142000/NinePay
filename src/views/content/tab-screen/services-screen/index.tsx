import { View } from 'react-native';
import React from 'react';
import { ServicesScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import WorkInProgress from '../../../../components/work_in-progress/WorkInProgress';
import useScrollHandler from '../../../../hooks/useScrollHandler';

const ServicesScreen: React.FC = () => {
    const { scrollY, onScroll } = useScrollHandler();

    return (
        <ContentLayout
            {...{
                screenName: 'Services',
                onScroll: onScroll,
                scrollY: scrollY,
            }}
        >
            <View style={styles.np_container}>
                <WorkInProgress />
            </View>
        </ContentLayout>
    );
};

export default ServicesScreen;
