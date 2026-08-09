/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import { AddMoneyOptionsStyles as styles } from './styles';
import ContentLayout from '../../../../../../components/layout/content-layout/ContentLayout';
import useAddMOneyOptionsViewModel from '../../../../../../viewmodels/content-viewmodels/wallet/useAddMoneyOptionsViewModel';
import { colors, IconProps, ms } from '../../../../../../theme';
import OnlineInfo from './OnlineInfo';
import DepositeBankInfo from './DepositeBankInfo';

/**Components */
import WalletBanner from '@comp/wallet-banner/WalletBanner';
import ActionModal from '@comp/action-modal/ActionModal';

/**Icons */
import InfoIcon from '@svgs/info.svg';
import RightIcon from '@svgs/angle-right.svg';
import ListHeader from '@comp/list-header/ListHeader';
import ListItem from '@comp/list-item/ListItem';
import CompanyAccount from './CompanyAccount';
import SelectionList from '@comp/selection-list';
import Spinner from '@comp/spinner/Spinner';
import AccountQRDetailsContent from '../../../../../../components/modal-content/account-qr-details-content';
import UseOfBankAccount from './UseOfBankAccount';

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
        AllOwnerBank,
        isAllOwnerBankLoading,
        openModal,
        setSelectAccountDetails,
        selectAccountDetails,
        handleCopy,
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
                <WalletBanner />

                <View style={styles.np_wallet_options_box}>
                    <View style={{ alignItems: 'flex-start' }}>
                        <ListHeader
                            {...{
                                title: 'Add Money Via',
                            }}
                        />
                    </View>
                    {/* info list  */}
                    {walletOptions?.map((item, index) => {
                        return (
                            <ListItem
                                key={index}
                                {...{
                                    isLeftBoxShow: true,
                                    onPress: item?.optionClick,
                                    data: item,
                                }}
                            >
                                <View style={styles.np_list_left_box}>
                                    <View style={styles.np_list_right_box}>
                                        <Text style={styles.np_list_title}>
                                            {item?.title}
                                        </Text>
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
                                    </View>
                                    <RightIcon
                                        {...IconProps(18)}
                                        fill={colors.np_text}
                                    />
                                </View>
                            </ListItem>
                        );
                    })}
                </View>
                <View style={styles.np_wallet_options_header_box}>
                    <View style={styles.np_wallet_options_header}>
                        <ListHeader
                            {...{
                                title: 'NinePay Bank Account',
                            }}
                        />
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={[styles.np_list_info_box]}
                            onPress={() =>
                                openModal(
                                    'NINEPAY_BANK',
                                    'Use of NinePay Bank Account',
                                )
                            }
                        >
                            <InfoIcon
                                {...IconProps(10)}
                                fill={colors.np_primary}
                            />
                            <Text style={styles.np_list_description}>
                                How to use
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {isAllOwnerBankLoading ? (
                        <Spinner
                            {...{
                                size: 20,
                            }}
                        />
                    ) : (
                        <CompanyAccount
                            {...{
                                openModal,
                                selectAccountDetails,
                                handleCopy,
                            }}
                        />
                    )}
                </View>
                <ActionModal
                    {...{
                        isModalVisible,
                        setIsModalVisible,
                        header: modalHeader ?? '',
                        onCloseModal: closeModal,
                        isModalCenter:
                            modalType === 'SELECT_BANK' ? false : true,
                    }}
                >
                    <View style={styles.np_action_modal}>
                        {modalType === 'ONLINE' ? (
                            <OnlineInfo />
                        ) : modalType === 'MANUAL' ? (
                            <DepositeBankInfo />
                        ) : modalType === 'SELECT_BANK' ? (
                            <View style={{ gap: ms(10) }}>
                                {AllOwnerBank?.map(
                                    (item: any, index: number) => {
                                        return (
                                            <SelectionList
                                                key={index}
                                                {...{
                                                    imageUrl: item?.bankLogoUrl,
                                                    title: item?.bankName,
                                                    subTitle:
                                                        item?.accountNumber,
                                                    isSelected:
                                                        selectAccountDetails?.companyBankAccountId ===
                                                        item.companyBankAccountId,
                                                    onPress: () => {
                                                        setSelectAccountDetails(
                                                            item,
                                                        );
                                                        setTimeout(
                                                            () =>
                                                                setIsModalVisible(
                                                                    false,
                                                                ),
                                                            300,
                                                        );
                                                    },
                                                }}
                                            />
                                        );
                                    },
                                )}
                            </View>
                        ) : modalType === 'SHOW_QR' ? (
                            <AccountQRDetailsContent
                                {...{
                                    selectAccountDetails,
                                    handleCopy,
                                }}
                            />
                        ) : modalType === 'NINEPAY_BANK' ? (
                            <UseOfBankAccount />
                        ) : null}
                    </View>
                </ActionModal>
            </ContentLayout>
        </>
    );
};

export default AddMoneyOptionsScreen;
