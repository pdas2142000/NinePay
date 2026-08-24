/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Components */
import ImageBox from '@comp/image-box';
import { ContentLayout } from '@layout';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Styles */
import { RaiseComplaintScreenStyles as styles } from './styles';

const RaiseComplaintScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return (
        <ContentLayout
            screenName="Raise Complaint"
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            headerChildren={
                <View style={styles.np_bharat_connect_logo}>
                    <ImageBox
                        source={require('@images/bharat-connect/BC_primary.png')}
                        resizeMode="contain"
                    />
                </View>
            }
        >
            <Text>Hello</Text>
        </ContentLayout>
    );
};

export default RaiseComplaintScreen;
