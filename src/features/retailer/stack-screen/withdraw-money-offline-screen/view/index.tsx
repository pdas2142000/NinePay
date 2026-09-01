/**React Imports */
import React from 'react';
import { Text } from 'react-native';

/**Local Imports */
import useWithdrawMoneyOfflineViewModel from '../viewmodel/useWithdrawMoneyOfflineViewModel';

/**Components */
import { ContentLayout } from '@layout';

/**Styles */
import { WithdrawMoneyOfflineStyles as styles } from './styles';

const WithdrawMoneyOfflineScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } =
        useWithdrawMoneyOfflineViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Withdraw Money Offline',
                onScroll,
                scrollY,
                scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <Text style={styles.np_text}>Withdraw Money Offline</Text>
        </ContentLayout>
    );
};

export default WithdrawMoneyOfflineScreen;
