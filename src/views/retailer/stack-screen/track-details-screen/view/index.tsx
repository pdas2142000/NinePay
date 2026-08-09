import { View, Text } from 'react-native';
import React from 'react';
import useTrackDetailsViewmodel from '../viewmodel/useTrackDetailsViewmodel';
import { TrackDetailsScreenStyles as styles } from './styles';
import ContentLayout from '@layout/content-layout/ContentLayout';
import DataStateWrapper from '@comp/view-state/ViewState';
import { colors, IconProps } from '../../../../../theme';
import ListItem from '@comp/list-item/ListItem';
import TrackDetailsSkeleton from './track-details-skeleton/TrackDetailsSkeleton';
import ClipIcon from '@svgs/clip.svg';
import Button from '@comp/button/Button';
import InfoBanner from '@comp/info-banner/InfoBanner';
import ActionModal from '@comp/action-modal/ActionModal';
import AttachmentView from '../../../../../components/modal-content/attachment-view/AttachmentView';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import Spinner from '@comp/spinner/Spinner';
import { listItemDataProps } from '../model/trackDetails.model';
import RightIcon from '@svgs/angle-right.svg';
import RechargeDetails from './RechargeDetails';
import SupportDetails from './SupportDetails';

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
    } = useTrackDetailsViewmodel();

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
                    enableRefresh: true,
                    isScrollWhenLoading: isLoading,
                    isNestedBack: backToProfile,
                    nestedBackHandler: onBackNavigate,
                }}
            >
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
                                <View style={styles.np_header_box}>
                                    <ClipIcon
                                        {...IconProps(15)}
                                        fill={colors.np_primary}
                                    />
                                    <Text style={styles.np_header_text}>
                                        Attachments
                                    </Text>
                                </View>
                                {displayedAttachments.length === 0 ? (
                                    <View style={styles.np_no_attachment}>
                                        <View
                                            style={styles.np_no_attachment_anim}
                                        >
                                            <AnimatedLottie
                                                {...{
                                                    source: require('../../../../../assets/animation/no_attachment.json'),
                                                }}
                                            />
                                        </View>
                                        <Text
                                            style={styles.np_no_attachment_text}
                                        >
                                            There are no attachments for this
                                            request.
                                        </Text>
                                    </View>
                                ) : (
                                    displayedAttachments.map((item, index) => {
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
                        )}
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
                <Text
                    style={styles.np_file_name_text}
                    // numberOfLines={1}
                    // ellipsizeMode="tail"
                >
                    {data?.fileName}
                </Text>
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
                <RightIcon {...IconProps(20)} fill={colors.np_primary} />
            )}
        </View>
    );
};
