/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Local Imports */
import useAddBankAccountViewModel from '../viewmodel/useAddBankAccountViewModel';
import { AddBankAccountScreenStyles as styles } from './styles';

/** Components */
import { ContentLayout } from '@layout';

const AddBankAccountScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY } = useAddBankAccountViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Add Bank Account',
                isScreenBack: true,
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                enableRefresh: false,
                contentStyle: styles.np_container,
            }}
        >
            <View style={styles.np_placeholder_box}>
                <Text style={styles.np_placeholder_text}>Add Bank Account</Text>
            </View>
        </ContentLayout>
    );
};

export default AddBankAccountScreen;
