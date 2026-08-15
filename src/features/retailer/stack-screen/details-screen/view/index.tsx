/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import PersonalDetails from './personal-details/PersonalDetails';
import useDetailsViewModel from '../viewmodel/useDetailsViewModel';
import ShopDetails from './shop-details/ShopDetails';
import DetailsSkeleton from './details-skeleton/DetailsSkeleton';
import { formatText } from '@utils';

/**Components */
import { ContentLayout } from '@layout';
import ToggleButton from '@comp/toggle-button';
import ActionModal from '@comp/action-modal';
import { PreviewImageBox } from '@mediaPreview';
import NotFound from '@comp/not-found';
import DataStateWrapper from '@comp/view-state';

/**Styles */
import { DetailsScreenStyles as styles } from './styles';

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

export default DetailsScreen;
