/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useTrackDetailsViewModel from '../viewmodel/useTrackDetailsViewModel';
import useAttachmentPreviewViewModel from '../viewmodel/useAttachmentPreviewViewModel';
import TrackDetailsSkeleton from './track-details-skeleton/TrackDetailsSkeleton';
import RechargeDetails from './details-content/RechargeDetails';
import ServiceRechargeDetails from './details-content/ServiceRechargeDetails';
import SupportDetails from './details-content/SupportDetails';
import BillPaymentDetails from './details-content/BillPaymentDetails';
import ComplaintDetails from './details-content/ComplaintDetails';
import WithdrawalDetails from './details-content/WithdrawalDetails';
import PaymentRequestDetails from './details-content/PaymentRequestDetails';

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
import DetailsCommercials from '@comp/details-commercials';

/**Images */
import BharatConnectLogo from '@images/bharat-connect/bc_promary.svg';

/**Styles */
import { TrackDetailsScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import type { RechargeRequestDetailsResponse } from '@features/retailer/shared/model/retailerShared.model';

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
        supportDetailsData,
        rechargeDetailsData,
        serviceRechargeDetailsData,
        withdrawalDetailsData,
        paymentRequestDetailsData,
        isDraftStatus,
        ClickFinalSubmit,
        getStatusColor,
        backToProfile,
        onBackNavigate,
        headerType,
        billPaymentData,
        isHistoryDetails,
        complaintData,
        isComplaintDetails,
        type,
        commercialDetails,
        fetchCommercialDetails,
    } = useTrackDetailsViewModel();

    const attachmentPreview = useAttachmentPreviewViewModel({
        type,
        supportDetails: supportDetailsData,
        rechargeDetails:
            type === 'RECHARGE' && headerType !== 'online'
                ? (rechargeDetailsData as
                      | RechargeRequestDetailsResponse
                      | undefined)
                : undefined,
        withdrawalDetails: withdrawalDetailsData,
    });
    const isStaticDetailsScreen = isHistoryDetails || isComplaintDetails;
    const showAttachments =
        !isStaticDetailsScreen &&
        type !== 'RECHARGE_HISTORY' &&
        type !== 'PAYMENT_REQUEST' &&
        headerType !== 'online';

    const detailsContent = (() => {
        switch (type) {
            case 'COMPLAINT':
                return complaintData ? (
                    <ComplaintDetails
                        complaintData={complaintData}
                        getStatusColor={getStatusColor}
                    />
                ) : null;
            case 'BBPS_HISTORY':
                return billPaymentData ? (
                    <BillPaymentDetails
                        billPaymentData={billPaymentData}
                        getStatusColor={getStatusColor}
                    />
                ) : null;
            case 'RECHARGE_HISTORY':
                return serviceRechargeDetailsData ? (
                    <ServiceRechargeDetails
                        data={serviceRechargeDetailsData}
                        getStatusColor={getStatusColor}
                    />
                ) : null;
            case 'SUPPORT':
                return supportDetailsData ? (
                    <SupportDetails
                        supportDetailsData={supportDetailsData}
                        getStatusColor={getStatusColor}
                    />
                ) : null;
            case 'WITHDRAWAL':
                return withdrawalDetailsData ? (
                    <WithdrawalDetails
                        withdrawalDetailsData={withdrawalDetailsData}
                        getStatusColor={getStatusColor}
                    />
                ) : null;
            case 'PAYMENT_REQUEST':
                return paymentRequestDetailsData ? (
                    <PaymentRequestDetails
                        paymentRequestDetailsData={paymentRequestDetailsData}
                        getStatusColor={getStatusColor}
                    />
                ) : null;
            case 'RECHARGE':
                return rechargeDetailsData ? (
                    <RechargeDetails
                        rechargeDetailsData={rechargeDetailsData}
                        getStatusColor={getStatusColor}
                        headerType={headerType}
                    />
                ) : null;
            default:
                return null;
        }
    })();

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
                    enableRefresh: !isStaticDetailsScreen,
                    isScrollWhenLoading: !isStaticDetailsScreen && isLoading,
                    isNestedBack: backToProfile,
                    nestedBackHandler: onBackNavigate,
                    headerChildren: isHistoryDetails ? (
                        <View style={styles.np_bharat_connect_logo}>
                            <BharatConnectLogo width="100%" height="100%" />
                        </View>
                    ) : undefined,
                }}
            >
                {isStaticDetailsScreen ? (
                    <View style={styles.np_content_wrapper}>
                        {detailsContent}
                    </View>
                ) : (
                    <DataStateWrapper
                        isLoading={isLoading}
                        isError={isError}
                        loadingComponent={<TrackDetailsSkeleton />}
                    >
                        <View style={styles.np_content_wrapper}>
                            {detailsContent}

                            {(type === 'BBPS_HISTORY' ||
                                (type === 'RECHARGE_HISTORY' &&
                                    serviceRechargeDetailsData?.status ===
                                        'SUCCESS')) && (
                                <DetailsCommercials
                                    details={commercialDetails}
                                    onViewDetails={fetchCommercialDetails}
                                />
                            )}

                            {showAttachments && (
                                <View style={styles.np_info_container}>
                                    <SectionHeader
                                        title="Attachments"
                                        subtitle="Tap a file to preview"
                                        style={styles.np_header_box}
                                    />
                                    {attachmentPreview.attachments.length ===
                                    0 ? (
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
                                        attachmentPreview.attachments.map(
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
                                                            attachmentPreview.openPreview(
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
                                                            attachmentPreview.isFetching &&
                                                            attachmentPreview.loadingAttachmentId ===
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
                                                            !attachmentPreview.isFetching ||
                                                            attachmentPreview.loadingAttachmentId !==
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
                {!isStaticDetailsScreen && isDraftStatus && (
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
                    isModalVisible: attachmentPreview.showModal,
                    setIsModalVisible: attachmentPreview.setShowModal,
                    onCloseModal: () => attachmentPreview.setShowModal(false),
                    header: attachmentPreview.selectedAttachment?.fileName,
                    isModalCenter: true,
                }}
            >
                <AttachmentPreview
                    {...{
                        type:
                            attachmentPreview.selectedAttachment?.label ?? null,
                        url: attachmentPreview.attachmentLink ?? '',
                    }}
                />
            </ActionModal>
        </>
    );
};

export default TrackDetailsScreen;
