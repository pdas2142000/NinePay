/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import { AddMoneyOptionsStyles as styles } from './styles';
import ContentLayout from '../../../../../components/layout/content-layout/ContentLayout';
import useAddMOneyOptionsViewModel from '../../../../../viewmodels/content-viewmodels/wallet/useAddMoneyOptionsViewModel';
import { colors, IconProps } from '../../../../../theme';
import OnlineInfo from './OnlineInfo';
import DepositeBankInfo from './DepositeBankInfo';

/**Components */
import WalletBanner from '@comp/wallet-banner/WalletBanner';
import ActionModal from '@comp/action-modal/ActionModal';

/**Icons */
import InfoIcon from '@svgs/info.svg';
import RightIcon from '@svgs/angle-right.svg';

/**Main Export */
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
    } = useAddMOneyOptionsViewModel();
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
                <View style={styles.np_wrapper}>
                    <WalletBanner />
                    <View style={styles.np_wallet_options_box}>
                        {/* info list  */}
                        {walletOptions.map(
                            ({
                                id,
                                title,
                                description,
                                Icon,
                                onPress,
                                optionClick,
                            }) => (
                                <TouchableOpacity
                                    key={id}
                                    activeOpacity={0.8}
                                    style={styles.np_info_list}
                                    onPress={optionClick}
                                >
                                    <View style={styles.np_list_left_box}>
                                        <View style={styles.np_list_icon_box}>
                                            <Icon
                                                {...IconProps(19)}
                                                fill={colors.np_primary}
                                            />
                                        </View>
                                        <View style={styles.np_list_right_box}>
                                            <Text style={styles.np_list_title}>
                                                {title}
                                            </Text>
                                            <TouchableOpacity
                                                activeOpacity={0.8}
                                                style={styles.np_list_info_box}
                                                onPress={onPress}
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
                                                    {description}
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                    <RightIcon
                                        {...IconProps(20)}
                                        fill={colors.np_text}
                                    />
                                </TouchableOpacity>
                            ),
                        )}
                    </View>
                </View>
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
                        {modalType === 'online' ? (
                            <OnlineInfo />
                        ) : (
                            <DepositeBankInfo />
                        )}
                    </View>
                </ActionModal>
            </ContentLayout>
        </>
    );
};

export default AddMoneyOptionsScreen;
