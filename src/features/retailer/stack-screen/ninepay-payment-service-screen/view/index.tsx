import React from 'react';
import { View } from 'react-native';
import { ContentLayout } from '@layout';
import { useScrollHandler } from '@hooks';

const NinepayPaymentServiceScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return (
        <ContentLayout
            screenName="Ninepay Payment Service"
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
        >
            <View />
        </ContentLayout>
    );
};

export default NinepayPaymentServiceScreen;
