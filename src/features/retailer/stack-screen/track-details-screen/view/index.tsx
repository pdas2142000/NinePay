/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import useTrackDetailsViewModel from '../viewmodel/useTrackDetailsViewModel';
import TrackDetailsSkeleton from './track-details-skeleton/TrackDetailsSkeleton';
import { listItemDataProps } from '../model/trackDetails.model';
import RechargeDetails from './details-content/RechargeDetails';
import SupportDetails from './details-content/SupportDetails';
import BillPaymentDetails from './details-content/BillPaymentDetails';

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
import ImageBox from '@comp/image-box';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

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
        attachmentData,
        rechargeAttachmentData,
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
    } = useTrackDetailsViewModel();

    const displayedAttachments = rechargeAttachmentData ?? attachmentData;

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
                    enableRefresh: !isHistoryDetails,
                    isScrollWhenLoading: !isHistoryDetails && isLoading,
                    isNestedBack: backToProfile,
                    nestedBackHandler: onBackNavigate,
                    headerChildren: isHistoryDetails ? (
                        <View style={styles.np_bharat_connect_logo}>
                            <ImageBox
                                source={require('@images/bharat-connect/BC_primary.png')}
                                resizeMode="contain"
                            />
                        </View>
                    ) : undefined,
                }}
            >
                {isHistoryDetails && billPaymentData ? (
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
                            {supportDetailsData && (
                                <SupportDetails
                                    {...{
                                        supportDetailsData: supportDetailsData,
                                        getStatusColor,
                                        ClickFinalSubmit,
                                    }}
                                />
                            )}
                            {rechargeDetailsData && (
                                <RechargeDetails
                                    {...{
                                        rechargeDetailsData,
                                        getStatusColor,
                                        headerType,
                                    }}
                                />
                            )}

                            {headerType !== 'online' && (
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
                                                    <TouchableOpacity
                                                        key={
                                                            item.attachmentId ??
                                                            index
                                                        }
                                                        activeOpacity={0.75}
                                                        style={
                                                            styles.np_attachment_card
                                                        }
                                                        accessibilityRole="button"
                                                        accessibilityLabel={`Preview ${item.fileName}`}
                                                        onPress={() =>
                                                            openModel(
                                                                item.label,
                                                                item,
                                                            )
                                                        }
                                                    >
                                                        <View
                                                            style={
                                                                styles.np_attachment_icon
                                                            }
                                                        >
                                                            {AttachmentIcon && (
                                                                <AttachmentIcon
                                                                    {...IconProps(
                                                                        item.size ??
                                                                            18,
                                                                    )}
                                                                    fill={
                                                                        colors.np_primary
                                                                    }
                                                                />
                                                            )}
                                                        </View>
                                                        <ListData
                                                            {...{
                                                                data: item,
                                                                isFetching,
                                                                loadingAttachmentId,
                                                            }}
                                                        />
                                                    </TouchableOpacity>
                                                );
                                            },
                                        )
                                    )}
                                </View>
                            )}
                        </View>
                    </DataStateWrapper>
                )}
                {!isHistoryDetails && isDraftStatus && (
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

const ListData: React.FC<listItemDataProps> = ({
    data,
    isFetching,
    loadingAttachmentId,
}) => {
    const showLoader = isFetching && loadingAttachmentId === data?.attachmentId;
    return (
        <View style={styles.np_list_box}>
            <View style={styles.np_file_name_box}>
                <Text style={styles.np_file_name_text}>{data?.fileName}</Text>
                <Text style={styles.np_file_size_text}>{data?.fileSize}</Text>
            </View>
            {showLoader ? (
                <Spinner
                    {...{
                        size: 20,
                        strokeWidth: 3,
                    }}
                />
            ) : (
                <View style={styles.np_direction_box}>
                    <RightIcon {...IconProps(14)} fill={colors.np_primary} />
                </View>
            )}
        </View>
    );
};
