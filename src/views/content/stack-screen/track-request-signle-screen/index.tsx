/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useTrackRequestSingleScreenViewModel from '@viewmodels/content-viewmodels/track-request/useTrackRequestSingleScreenViewModel';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import ListData from './ListData';
import SingleDetailsSkeleton from './single-details-skeleton/SingleDetailsSkeleton';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import ListItem from '@comp/list-item/ListItem';
import ActionModal from '@comp/action-modal/ActionModal';
import AttachmentView from '../../../../components/modal-content/attachment-view/AttachmentView';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';

/**Icons */
import ClipIcon from '@svgs/clip.svg';
import DataStateWrapper from '@comp/view-state/ViewState';
import InfoBanner from '@comp/info-banner/InfoBanner';
import Button from '@comp/button/Button';
import SupportDetails from './SupportDetails';
import RechargeDetails from './RechargeDetails';

/**Main Export */
const TrackRequestSingleScreen: React.FC = () => {
    const {
        onScroll,
        scrollY,
        scrollRef,
        attachmentData,
        modalType,
        setShowModal,
        showModal,
        openModel,
        selectedAttachment,
        isError,
        isLoading,
        onRefresh,
        refreshing,
        getStatusColor,
        isFetching,
        loadingAttachmentId,
        attachmentLink,
        ClickFinalSubmit,
        headerText,

        rechargeData,
        supportDetailsData,
        isDraftStatus,
    } = useTrackRequestSingleScreenViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: headerText,
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    isScreenBack: true,
                    contentStyle: styles.np_container,
                    onRefresh: onRefresh,
                    refreshing: refreshing,
                    enableRefresh: true,
                    isScrollWhenLoading: isLoading,
                }}
            >
                <DataStateWrapper
                    isLoading={isLoading}
                    isError={isError}
                    loadingComponent={<SingleDetailsSkeleton />}
                >
                    <View style={styles.np_content_wrapper}>
                        {supportDetailsData && (
                            <SupportDetails
                                {...{
                                    supportDetailsData: supportDetailsData,
                                    getStatusColor,
                                    ClickFinalSubmit,
                                }}
                            />
                        )}
                        {rechargeData && (
                            <RechargeDetails
                                {...{
                                    rechargeDetailsData: rechargeData,
                                    getStatusColor,
                                }}
                            />
                        )}

                        <View style={styles.np_info_container}>
                            <View style={styles.np_header_box}>
                                <ClipIcon
                                    {...IconProps(15)}
                                    fill={colors.np_primary}
                                />
                                <Text style={styles.np_header_text}>
                                    Attachments
                                </Text>
                            </View>
                            {attachmentData?.length === 0 ? (
                                <View style={styles.np_no_attachment}>
                                    <View style={styles.np_no_attachment_anim}>
                                        <AnimatedLottie
                                            {...{
                                                source: require('../../../../assets/animation/no_attachment.json'),
                                            }}
                                        />
                                    </View>
                                    <Text style={styles.np_no_attachment_text}>
                                        There are no attachments for this
                                        request.
                                    </Text>
                                </View>
                            ) : (
                                attachmentData?.map((item, index) => {
                                    return (
                                        <ListItem
                                            key={index}
                                            {...{
                                                isLeftBoxShow: true,
                                                data: item,
                                                onPress: () => {
                                                    openModel(
                                                        item?.label,
                                                        item,
                                                    );
                                                },
                                            }}
                                        >
                                            <ListData
                                                {...{
                                                    data: item,
                                                    isFetching,
                                                    loadingAttachmentId,
                                                }}
                                            />
                                        </ListItem>
                                    );
                                })
                            )}
                        </View>
                    </View>
                </DataStateWrapper>
                {isDraftStatus && (
                    <View style={styles.np_draft_wrapper}>
                        <InfoBanner
                            {...{
                                info: 'This request is saved as a draft. Please check the details and submit it when you are ready.',
                            }}
                        />
                        <View style={{ marginTop: -10 }}>
                            <Button
                                {...{
                                    title: 'Final submit',
                                    onPress: ClickFinalSubmit,
                                }}
                            />
                        </View>
                    </View>
                )}
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: showModal,
                    setIsModalVisible: setShowModal,
                    onCloseModal: () => setShowModal(false),
                    header: selectedAttachment?.fileName,
                    isModalCenter: true,
                }}
            >
                <AttachmentView
                    {...{
                        type: modalType,
                        url: attachmentLink ?? '',
                    }}
                />
            </ActionModal>
        </>
    );
};

export default TrackRequestSingleScreen;
