/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import useAddMoneyOptionsViewModel from '../viewmodel/useAddMoneyOptionsViewModel';
import OnlineInfo from './OnlineInfo';
import DepositBankInfo from './DepositBankInfo';

/**Components */
import { ContentLayout } from '@layout';
import WalletBanner from '@comp/wallet-banner';
import ActionModal from '@comp/action-modal';
import SectionHeader from '@comp/section-header';
import ActionListCard from '@comp/action-list-card';

/**Icons */
import InfoIcon from '@svgs/info.svg';
import AddMoneyImage from '@images/add-money.svg';

/**Styles */
import { AddMoneyOptionsStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import AppFooter from '@comp/app-footer';

const AddMoneyOptionsScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        closeModal,
        modalType,
        isModalVisible,
        setIsModalVisible,
        walletOptions,
        modalHeader,
    } = useAddMoneyOptionsViewModel();
    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Add Money',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    enableRefresh: false,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                }}
            >
                <WalletBanner ImageComponent={AddMoneyImage} />

                <View style={styles.np_wallet_options_box}>
                    <SectionHeader
                        title="Add Money Via"
                        subtitle="Choose your preferred payment method"
                    />
                    <View style={styles.np_options_list}>
                        {walletOptions?.map((item) => {
                            const Icon = item.Icon;
                            return (
                                <ActionListCard
                                    key={item.id}
                                    title={item.title}
                                    onPress={item.optionClick}
                                    accessibilityLabel={`Open ${item.title}`}
                                    leading={
                                        <Icon
                                            {...IconProps(20)}
                                            fill={colors.np_primary}
                                        />
                                    }
                                    subtitleContent={
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            style={styles.np_list_info_box}
                                            onPress={item?.onPress}
                                        >
                                            <InfoIcon
                                                {...IconProps(10)}
                                                fill={colors.np_primary}
                                            />
                                            <Text
                                                style={
                                                    styles.np_list_description
                                                }
                                            >
                                                {item?.description}
                                            </Text>
                                        </TouchableOpacity>
                                    }
                                    showChevron
                                />
                            );
                        })}
                    </View>
                </View>
                <AppFooter />
                <ActionModal
                    {...{
                        isModalVisible,
                        setIsModalVisible,
                        header: modalHeader ?? '',
                        onCloseModal: closeModal,
                        isModalCenter: true,
                    }}
                >
                    <View style={styles.np_action_modal}>
                        {modalType === 'ONLINE' ? (
                            <OnlineInfo />
                        ) : modalType === 'MANUAL' ? (
                            <DepositBankInfo />
                        ) : null}
                    </View>
                </ActionModal>
            </ContentLayout>
        </>
    );
};

export default AddMoneyOptionsScreen;
