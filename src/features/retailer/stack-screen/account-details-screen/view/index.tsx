/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import { formatText } from '@utils';
import ShopDetails from './shop-details/ShopDetails';
import DetailsSkeleton from './details-skeleton/DetailsSkeleton';
import PersonalDetails from './personal-details/PersonalDetails';
import useDetailsViewModel from '../viewmodel/useDetailsViewModel';

/**Components */
import { ContentLayout } from '@layout';
import NotFound from '@comp/not-found';
import ActionModal from '@comp/action-modal';
import ToggleButton from '@comp/toggle-button';
import { PreviewImageBox } from '@mediaPreview';
import DataStateWrapper from '@comp/view-state';
import WalletActiveRequest from '@features/retailer/tab-screen/wallet-screen/view/wallet-active-request/WalletActiveRequest';

/**Styles */
import { AccountDetailsScreenStyles as styles } from './styles';

/** Main Export */
const AccountDetailsScreen: React.FC = () => {
    const { 
        TabData,
        scrollY,
        onScroll,
        scrollRef,
        isPending,
        openModal,
        documentId,
        WalletInfo,
        selectedType,
        selectedItem,
        setSelectedType,
        userResponseData,
        singleDocumentData,
        isDetailsLoading,
        isDocumentReviewModal,
        setIsDocumentReviewModal,
        isWalletApprove,
    } = useDetailsViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Account Details',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    enableRefresh: false,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                    headerBottomContent: (
                        <ToggleButton
                            options={TabData}
                            value={selectedType}
                            onChange={setSelectedType}
                        />
                    ),
                }}
            >
                {
                    <DataStateWrapper
                        isLoading={isDetailsLoading}
                        loadingComponent={
                            <DetailsSkeleton type={selectedType} />
                        }
                        emptyComponent={
                            <NotFound
                                {...{
                                    title: "Your wallet isn't active yet. Please complete the verification process to activate it",
                                    containerStyle: styles.np_empty_container,
                                }}
                            />
                        }
                    >
                        {selectedType === 'MY_DETAILS' ? (
                            <PersonalDetails
                                {...{
                                    userResponseData,
                                }}
                            />
                        ) : isWalletApprove ? (
                            <ShopDetails
                                {...{
                                    WalletInfo,
                                    openModal,
                                    isPending,
                                    documentId,
                                }}
                            />
                        ) : (
                            // Show one consistent PENDING UI whenever the
                            // wallet has not been approved yet.
                            <WalletActiveRequest status="PENDING" />
                        )}
                    </DataStateWrapper>
                }
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: isDocumentReviewModal,
                    setIsModalVisible: setIsDocumentReviewModal,
                    header: formatText(selectedItem?.documentType),
                    onCloseModal: () => setIsDocumentReviewModal(false),
                    isModalCenter: true,
                }}
            >
                <View style={styles.np_modal_content}>
                    <PreviewImageBox
                        {...{
                            image: singleDocumentData,
                            mode: 'contain',
                        }}
                    />
                </View>
            </ActionModal>
        </>
    );
};

export default AccountDetailsScreen;
