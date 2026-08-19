/**React Imports */
import React from 'react';
import { Text } from 'react-native';

/**Local Imports */
import { SingleServiceScreenStyles as styles } from './styles';
import useSingleServiceViewModel from '../viewmodel/useSingleServiceViewModel';

/**Components */
import { ContentLayout } from '@layout';

const SingleServiceScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useSingleServiceViewModel();

    return (
        <ContentLayout
            screenName="Service"
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
        >
            <Text style={styles.np_text}>Single service</Text>
        </ContentLayout>
    );
};

export default SingleServiceScreen;
