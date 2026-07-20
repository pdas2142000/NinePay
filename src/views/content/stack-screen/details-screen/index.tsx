/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import { DetailsScreenStyles as styles } from './styles';
import PersonalDetails from './personal-details/PersonalDetails';
import useDetailsViewModel from '@viewmodels/content-viewmodels/details/useDetailsViewModel';
import ShopDetails from './shop-details/ShopDetails';

/**Components */
import ContentLayout from '@layout/content-layout/ContentLayout';
import ToggleButton from '@comp/toggle-button/ToggleButton';
import ActionModal from '@comp/action-modal/ActionModal';
import PreviewImageBox from '../../../../components/modal-content/preview-image-box/PreviewImageBox';
import DetailsSkeleton from './details-skeleton/DetailsSkeleton';
import NotFound from '@comp/not-found/NotFound';
import DataStateWrapper from '@comp/view-state/ViewState';

const DetailsScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        TabData,
        selectedType,
        setSelectedType,
        userResponseData,
        isDocumentReviewModal,
        setIsDocumentReviewModal,
        selectedItem,
        singleDocumentData,
        isPending,
        openModal,
        extractArratDocument,
        documentId,
        WalletInfo,
        isDetailsLoading,
        isError,
    } = useDetailsViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Details',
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
                        isError={isError}
                        loadingComponent={<DetailsSkeleton />}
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
                                    isPending,
                                    openModal,
                                    extractArratDocument,
                                    documentId,
                                }}
                            />
                        ) : (
                            <ShopDetails
                                {...{
                                    WalletInfo,
                                    openModal,
                                    isPending,
                                    documentId,
                                }}
                            />
                        )}
                    </DataStateWrapper>
                }
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: isDocumentReviewModal,
                    setIsModalVisible: setIsDocumentReviewModal,
                    header: selectedItem?.lable,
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

export default DetailsScreen;
