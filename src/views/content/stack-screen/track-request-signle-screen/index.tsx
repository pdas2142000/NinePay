/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useTrackRequestSingleScreenViewModel from '../../../../viewmodels/content-viewmodels/track-request/useTrackRequestSingleScreenViewModel';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import ListData from './ListData';
import ProgresRequest from './progres-request/ProgresRequest';
import { IssueInfoBoxProps } from '../../../../models/content-models/track-request/TrackRequestSingle.model';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import ListItem from '@comp/list-item/ListItem';
import ActionModal from '@comp/action-modal/ActionModal';
import PluseButton from '@comp/pluse-button/PluseButton';
import AttachmentView from '../../../../components/modal-content/attachment-view/AttachmentView';

/**Icons */
import CategoryIcon from '@svgs/category.svg';
import ClipIcon from '@svgs/clip.svg';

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
        ProgressData,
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
                    headerChildren: (
                        <PluseButton
                            {...{
                                value: 'Status',
                                color: colors.np_primary,
                            }}
                        />
                    ),
                }}
            >
                <View style={styles.np_content_wrapper}>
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
                                    value: 'Wallet',
                                }}
                            />
                            <IssueInfoBox
                                {...{
                                    title: 'Sub Category',
                                    value: 'Money Not Received',
                                }}
                            />
                        </View>
                        <IssueInfoBox
                            {...{
                                title: 'Description',
                                value: 'lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates, quam.',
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
                        {attachmentData?.map((item, index) => {
                            return (
                                <ListItem
                                    key={index}
                                    {...{
                                        isLeftBoxShow: true,
                                        data: item,
                                        onPress: () => {
                                            openModel(item?.label, item);
                                        },
                                    }}
                                >
                                    <ListData
                                        {...{
                                            data: item,
                                        }}
                                    />
                                </ListItem>
                            );
                        })}
                    </View>
                    <ProgresRequest
                        {...{
                            ProgressData,
                        }}
                    />
                </View>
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
