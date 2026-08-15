/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import IssueDetailsForm from './IssueDetailsForm';
import AttachmentForm from './AttachmentForm';
import useHelpCenterViewModel from '../viewmodel/useHelpCenterViewModel';

/**Components */
import { ContentLayout } from '@layout';
import SectionHeader from '@comp/section-header';

/**Icons */
import LockIcon from '@svgs/lock.svg';

/**Styles */
import { HelpCenterStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

const HelpCenterScreen: React.FC = () => {
    const {
        isAttachmentDisabled,
        issueFormRef,
        setIsAttachmentDisabled,
        ticketId,
        setTicketId,
        scrollY,
        onScroll,
        scrollRef,
        scrollToTop,
        singleTicketData,
        draftId,
        onBackNavigate,
    } = useHelpCenterViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Help Center',
                isScreenBack: true,
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isNestedBack: true,
                nestedBackHandler: onBackNavigate,
            }}
        >
            <View style={styles.np_form_content_box}>
                {/* Issue Details */}
                <View style={styles.np_wrapper}>
                    <SectionHeader
                        title="Tell Us About Your Issue"
                        subtitle="Select a category and briefly describe your issue."
                        style={styles.np_header_box}
                    >
                        <View style={styles.np_step_badge}>
                            <Text style={styles.np_step_text}>STEP 1</Text>
                        </View>
                    </SectionHeader>
                    <IssueDetailsForm
                        {...{
                            setTicketId,
                            issueFormRef,
                            setIsAttachmentDisabled,
                            singleTicketData,
                        }}
                    />
                </View>

                {/* Attachment Form */}
                <View style={styles.np_wrapper}>
                    <SectionHeader
                        title="Supporting Evidence"
                        subtitle="Add photos, videos, or audio for more context."
                        style={styles.np_header_box}
                    >
                        <View style={styles.np_optional_badge}>
                            <Text style={styles.np_optional_text}>
                                OPTIONAL
                            </Text>
                        </View>
                    </SectionHeader>
                    <AttachmentForm
                        {...{
                            ticketId: ticketId?.id,
                            ticketRef: ticketId?.ref,
                            validateIssueForm: () =>
                                issueFormRef.current?.() ??
                                Promise.resolve(false),
                            scrollToIssueForm: scrollToTop,
                            draftId,
                        }}
                    />
                    {isAttachmentDisabled && !draftId && (
                        <View style={styles.np_desable_box}>
                            <View style={styles.np_lock_box}>
                                <LockIcon
                                    {...IconProps(22)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <View style={styles.np_desable_text_box}>
                                <Text style={styles.np_desable_text}>
                                    Please submit your issue details first to
                                    enable attachment.
                                </Text>
                            </View>
                        </View>
                    )}
                </View>
            </View>
        </ContentLayout>
    );
};

export default HelpCenterScreen;
