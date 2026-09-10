/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useTrackDetailsViewModel from '../viewmodel/useTrackDetailsViewModel';
import TrackDetailsSkeleton from './track-details-skeleton/TrackDetailsSkeleton';
import RechargeDetails from './details-content/RechargeDetails';
import ServiceRechargeDetails from './details-content/ServiceRechargeDetails';
import SupportDetails from './details-content/SupportDetails';
import BillPaymentDetails from './details-content/BillPaymentDetails';
import ComplaintDetails from './details-content/ComplaintDetails';
import WithdrawalDetails from './details-content/WithdrawalDetails';

/**Components */
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import Button from '@comp/button';
import InfoBanner from '@comp/info-banner';
import ActionModal from '@comp/action-modal';
import { AttachmentPreview } from '@mediaPreview';
import AnimatedLottie from '@comp/animated-lottie';
import Spinner from '@comp/spinner';
import SectionHeader from '@comp/section-header';
import ActionListCard from '@comp/action-list-card';

/**Images */
import BharatConnectLogo from '@images/bharat-connect/bc_promary.svg';

/**Styles */
import { TrackDetailsScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const TrackDetailsScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        headerText,
        onRefresh,
        refreshing,
        isLoading,
        isError,
        isFetching,
        loadingAttachmentId,
        supportDetailsData,
        rechargeDetailsData,
        serviceRechargeDetailsData,
        isServiceRechargeDetails,
        withdrawalDetailsData,
        attachmentData,
        rechargeAttachmentData,
        withdrawalAttachmentData,
        openModel,
        isDraftStatus,
        ClickFinalSubmit,
        selectedAttachment,
        modalType,
        attachmentLink,
        getStatusColor,
        showModal,
        setShowModal,
        backToProfile,
        onBackNavigate,
        headerType,
        billPaymentData,
        isHistoryDetails,
        complaintData,
        isComplaintDetails,
    } = useTrackDetailsViewModel();

    const displayedAttachments =
        withdrawalAttachmentData ?? rechargeAttachmentData ?? attachmentData;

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
                    enableRefresh: !isHistoryDetails && !isComplaintDetails,
                    isScrollWhenLoading:
                        !isHistoryDetails && !isComplaintDetails && isLoading,
                    isNestedBack: backToProfile,
                    nestedBackHandler: onBackNavigate,
                    headerChildren: isHistoryDetails ? (
                        <View style={styles.np_bharat_connect_logo}>
                            <BharatConnectLogo width="100%" height="100%" />
                        </View>
                    ) : undefined,
                }}
            >
                {isComplaintDetails && complaintData ? (
                    <View style={styles.np_content_wrapper}>
                        <ComplaintDetails
                            complaintData={complaintData}
                            getStatusColor={getStatusColor}
                        />
                    </View>
                ) : isHistoryDetails && billPaymentData ? (
                    <View style={styles.np_content_wrapper}>
                        <BillPaymentDetails
                            billPaymentData={billPaymentData}
                            getStatusColor={getStatusColor}
                        />
                    </View>
                ) : (
                    <DataStateWrapper
                        isLoading={isLoading}
                        isError={isError}
                        loadingComponent={<TrackDetailsSkeleton />}
                    >
                        <View style={styles.np_content_wrapper}>
                            {isServiceRechargeDetails && serviceRechargeDetailsData && (
                                <ServiceRechargeDetails
                                    data={serviceRechargeDetailsData}
                                    getStatusColor={getStatusColor}
                                />
                            )}
                            {!isServiceRechargeDetails && supportDetailsData && (
                                <SupportDetails
                                    {...{
                                        supportDetailsData: supportDetailsData,
                                        getStatusColor,
                                        ClickFinalSubmit,
                                    }}
                                />
                            )}
                            {!isServiceRechargeDetails && rechargeDetailsData && (
                                <RechargeDetails
                                    {...{ 
                                        rechargeDetailsData,
                                        getStatusColor,
                                        headerType,
                                    }}
                                />
                            )}
                            {!isServiceRechargeDetails && withdrawalDetailsData && (
                                <WithdrawalDetails
                                    withdrawalDetailsData={
                                        withdrawalDetailsData
                                    }
                                    getStatusColor={getStatusColor}
                                />
                            )}

                            {!isServiceRechargeDetails && headerType !== 'online' && (
                                <View style={styles.np_info_container}>
                                    <SectionHeader
                                        title="Attachments"
                                        subtitle="Tap a file to preview"
                                        style={styles.np_header_box}
                                    />
                                    {displayedAttachments.length === 0 ? (
                                        <View style={styles.np_no_attachment}>
                                            <View
                                                style={
                                                    styles.np_no_attachment_anim
                                                }
                                            >
                                                <AnimatedLottie
                                                    {...{
                                                        source: require('../../../../../assets/animations/no-attachment.json'),
                                                    }}
                                                />
                                            </View>
                                            <Text
                                                style={
                                                    styles.np_no_attachment_text
                                                }
                                            >
                                                There are no attachments for
                                                this request.
                                            </Text>
                                        </View>
                                    ) : (
                                        displayedAttachments.map(
                                            (item, index) => {
                                                const AttachmentIcon =
                                                    item.Icon;
                                                return (
                                                    <ActionListCard
                                                        key={
                                                            item.attachmentId ??
                                                            index
                                                        }
                                                        title={item.fileName}
                                                        subtitle={item.fileSize}
                                                        style={
                                                            styles.np_attachment_card
                                                        }
                                                        leadingStyle={
                                                            styles.np_attachment_icon
                                                        }
                                                        accessibilityLabel={`Preview ${item.fileName}`}
                                                        onPress={() =>
                                                            openModel(
                                                                item.label,
                                                                item,
                                                            )
                                                        }
                                                        leading={
                                                            AttachmentIcon ? (
                                                                <AttachmentIcon
                                                                    {...IconProps(
                                                                        item.size ??
                                                                            18,
                                                                    )}
                                                                    fill={
                                                                        colors.np_primary
                                                                    }
                                                                />
                                                            ) : undefined
                                                        }
                                                        state={
                                                            isFetching &&
                                                            loadingAttachmentId ===
                                                                item.attachmentId ? (
                                                                <Spinner
                                                                    size={20}
                                                                    strokeWidth={
                                                                        3
                                                                    }
                                                                />
                                                            ) : undefined
                                                        }
                                                        showChevron={
                                                            !isFetching ||
                                                            loadingAttachmentId !==
                                                                item.attachmentId
                                                        }
                                                    />
                                                );
                                            },
                                        )
                                    )}
                                </View>
                            )}
                        </View>
                    </DataStateWrapper>
                )}
                {!isHistoryDetails && !isComplaintDetails && isDraftStatus && (
                    <View style={styles.np_draft_wrapper}>
                        <InfoBanner
                            {...{
                                info: 'This request is saved as a draft. Please check the details and submit it when you are ready.',
                            }}
                        />
                        <View style={styles.np_draft_action}>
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
                <AttachmentPreview
                    {...{
                        type: modalType,
                        url: attachmentLink ?? '',
                    }}
                />
            </ActionModal>
        </>
    );
};

export default TrackDetailsScreen;
