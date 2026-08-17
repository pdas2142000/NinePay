/**React Imports */
import React from 'react';

/**Local Imports */
import { BbpsFinalFormScreenStyles as styles } from './styles';
import useBbpsFinalFormViewModel from '../viewmodel/useBbpsFinalFormViewModel';

/**Components */
import { ContentLayout } from '@layout';
import ActionListCard from '@comp/action-list-card';
import ImageBox from '@comp/image-box';
import { View } from 'react-native';

const BbpsFinalFormScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, biller, displayName } =
        useBbpsFinalFormViewModel();

    return (
        <ContentLayout
            screenName={displayName}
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
            <ActionListCard
                title={biller.billerName}
                subtitle={biller.billerAliasName}
                titleProps={{ numberOfLines: 2 }}
                leading={
                    <View style={styles.np_biller_icon}>
                        <ImageBox
                            source={biller.billerIcon ?? undefined}
                            fallbackSource={require('@images/bill.png')}
                            resizeMode="contain"
                            imageStyle={styles.np_biller_icon}
                        />
                    </View>
                }
            />
        </ContentLayout>
    );
};

export default BbpsFinalFormScreen;
