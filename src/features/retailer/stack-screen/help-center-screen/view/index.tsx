/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import IssueDetailsForm from './IssueDetailsForm';
import AttachmentForm from './AttachmentForm';
import { colors, IconProps } from '@theme';

/**Components */
import { ContentLayout } from '@layout';

/**Icons */
import LockIcon from '@svgs/lock.svg';
import useHelpCenterViewModel from '../viewmodel/useHelpCenterViewModel';

/**Main Export */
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
                    <View style={styles.np_header_box}>
                        <View style={styles.np_heading_accent} />
                        <View style={styles.np_heading_copy}>
                            <View style={styles.np_heading_title_row}>
                                <Text style={styles.np_text_header}>
                                    Tell Us About Your Issue
                                </Text>
                                <View style={styles.np_step_badge}>
                                    <Text style={styles.np_step_text}>
                                        STEP 1
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.np_text_sub_header}>
                                Select a category and briefly describe your
                                issue.
                            </Text>
                        </View>
                    </View>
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
                    <View style={styles.np_header_box}>
                        <View style={styles.np_heading_accent} />
                        <View style={styles.np_heading_copy}>
                            <View style={styles.np_heading_title_row}>
                                <Text
                                    style={styles.np_text_header}
                                    numberOfLines={1}
                                    adjustsFontSizeToFit
                                    minimumFontScale={0.85}
                                >
                                    Supporting Evidence
                                </Text>
                                <View style={styles.np_optional_badge}>
                                    <Text style={styles.np_optional_text}>
                                        OPTIONAL
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.np_text_sub_header}>
                                Add photos, videos, or audio for more context.
                            </Text>
                        </View>
                    </View>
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
