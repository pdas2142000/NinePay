/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import SetupYourWalletForm from './SetupYourWalletForm';
import WalletDocument from './WalletDocument';
import useSetupYourWalletViewModel from '../viewmodel/useSetupYourWalletViewModel';

/**Components */
import { ContentLayout } from '@layout';
import NoticeCard from '@comp/notice-card';

/**Icons */
import WalletIcon from '@svgs/wallet.svg';

/**Styles */
import { SetupYourWalletStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const SetupYourWalletScreen: React.FC = () => {
    const walletHook = useSetupYourWalletViewModel();
    const {
        isWalletFormFill,
        headerContent,
        gstin,
        scrollRef,
        onScroll,
        scrollY,
        WalletSubmissionId,
    } = walletHook;

    return (
        <ContentLayout
            {...{
                screenName:
                    headerContent?.type === 'SETUP_YOUR_WALLET'
                        ? 'Set Up Your Wallet'
                        : 'Upload Documents',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_content}>
                <NoticeCard
                    title={
                        headerContent.type === 'SETUP_YOUR_WALLET'
                            ? 'Wallet activation'
                            : 'Required documents'
                    }
                    description={
                        headerContent.type === 'SETUP_YOUR_WALLET'
                            ? 'Complete the details below to request wallet activation.'
                            : 'Upload the required documents to complete your activation request.'
                    }
                    icon={
                        <WalletIcon
                            {...IconProps(18)}
                            fill={colors.np_primary}
                        />
                    }
                    style={styles.np_info_header}
                />
                {isWalletFormFill ? (
                    <WalletDocument
                        {...{
                            WalletSubmissionId,
                            gstin,
                        }}
                    />
                ) : (
                    <SetupYourWalletForm {...walletHook} />
                )}
            </View>
        </ContentLayout>
    );
};

export default SetupYourWalletScreen;
