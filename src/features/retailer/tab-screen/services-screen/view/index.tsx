/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { ServicesScreenStyles as styles } from './styles';
import useServicesViewModel from '../viewmodel/useServicesViewModel';

/**Components */
import { ContentLayout } from '@layout';
import WorkInProgress from '@comp/work-in-progress';

/**Main Export */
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
