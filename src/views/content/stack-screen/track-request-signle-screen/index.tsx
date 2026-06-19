/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useTrackRequestSingleScreenViewModel from '../../../../viewmodels/content-viewmodels/track-request/useTrackRequestSingleScreenViewModel';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import ListData from './ListData';
import { IssueInfoBoxProps } from '../../../../models/content-models/track-request/TrackRequestSingle.model';
import SingleDetailsSkeleton from './single-details-skeleton/SingleDetailsSkeleton';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import ListItem from '@comp/list-item/ListItem';
import ActionModal from '@comp/action-modal/ActionModal';
import PluseButton from '@comp/pluse-button/PluseButton';
import AttachmentView from '../../../../components/modal-content/attachment-view/AttachmentView';
import InternalError from '@comp/internal-error/InternalError';

/**Icons */
import CategoryIcon from '@svgs/category.svg';
import ClipIcon from '@svgs/clip.svg';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import { formatDate, formatText } from '../../../../utils';

/**Main Export */
const TrackRequestSingleScreen: React.FC = () => {
    const {
        onScroll,
        scrollY,
        scrollRef,
        ticketId,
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
        singleTicketData,
        getStatusColor,
        isFetching,
        loadingAttachmentId,
        attachmentLink,
    } = useTrackRequestSingleScreenViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: ticketId ?? '--',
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
                {isLoading ? (
                    <SingleDetailsSkeleton />
                ) : isError ? (
                    <InternalError />
                ) : (
                    <View style={styles.np_content_wrapper}>
                        <View style={styles.np_status_container}>
                            <View style={{ alignSelf: 'flex-start' }}>
                                <PluseButton
                                    {...{
                                        value: formatText(
                                            singleTicketData?.status ?? '--',
                                        ),
                                        color: getStatusColor(
                                            singleTicketData?.status ?? '--',
                                        ),
                                    }}
                                />
                            </View>
                            <Text style={styles.np_status_date}>
                                {formatDate(
                                    singleTicketData?.updatedAt,
                                    'Do MMM YYYY hh:mm A',
                                )}
                            </Text>
                        </View>
                        <IssueInfoBox
                            {...{
                                title: 'Agent Remarks',
                                value: singleTicketData?.adminRemarks ?? '--',
                            }}
                        />

                        <View style={styles.np_info_container}>
                            <View style={styles.np_header_box}>
                                <CategoryIcon
                                    {...IconProps(15)}
                                    fill={colors.np_primary}
                                />
                                <Text style={styles.np_header_text}>
                                    Issue Information
                                </Text>
                            </View>
                            <View style={styles.np_wrapper_info_box}>
                                <IssueInfoBox
                                    {...{
                                        title: 'Category',
                                        value:
                                            singleTicketData?.category?.toLocaleLowerCase() ??
                                            '--',
                                    }}
                                />
                                <IssueInfoBox
                                    {...{
                                        title: 'Sub Category',
                                        value:
                                            formatText(
                                                singleTicketData?.subCategory,
                                            ) ?? '--',
                                    }}
                                />
                            </View>
                            <IssueInfoBox
                                {...{
                                    title: 'Description',
                                    value: singleTicketData?.message ?? '--',
                                }}
                            />
                        </View>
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

const IssueInfoBox: React.FC<IssueInfoBoxProps> = ({ title, value }) => {
    return (
        <View style={styles.np_info_wrapper}>
            <View style={styles.np_info_inner}>
                <Text style={styles.np_info_label}>{title}</Text>
            </View>
            <View style={styles.np_info_box}>
                <Text style={styles.np_info_value}>{value}</Text>
            </View>
        </View>
    );
};
