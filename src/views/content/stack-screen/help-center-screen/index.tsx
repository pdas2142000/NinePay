/**React Imports */
import { Text, View } from 'react-native';
import React, { useCallback, useRef, useState } from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import IssueDetailsForm from './IssueDetailsForm';
import AttachmentForm from './AttachmentForm';
import { colors, IconProps } from '../../../../theme';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useScrollHandler from '@hooks/useScrollHandler';
import { TicketIdState } from '@models/content-models/help-center/helpCenter.model';

/**Icons */
import LockIcon from '@svgs/lock.svg';

/**Main Export */
const HelpCenterScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [ticketId, setTicketId] = useState<TicketIdState>({
        id: null,
        ref: null,
    });
    const [isAttachmentDisabled, setIsAttachmentDisabled] =
        useState<boolean>(true);

    const issueFormRef = useRef<(() => Promise<boolean>) | null>(null);

    const scrollToTop = useCallback(() => {
        scrollRef.current?.scrollTo({
            y: 0,
            animated: true,
        });
    }, [scrollRef]);

    return (
        <ContentLayout
            {...{
                screenName: 'Help Center',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                enableRefresh: false,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_form_content_box}>
                {/* Issue Details */}
                <View style={styles.np_wrapper}>
                    <View style={styles.np_header_box}>
                        <Text style={styles.np_text_header}>
                            Tell Us About Your Issue
                        </Text>
                        <Text style={styles.np_text_sub_header}>
                            Select a category and subcategory, then briefly
                            describe your issue.
                        </Text>
                    </View>
                    <IssueDetailsForm
                        {...{
                            setTicketId,
                            issueFormRef,
                            setIsAttachmentDisabled,
                        }}
                    />
                </View>

                {/* Attachment Form */}
                <View style={styles.np_wrapper}>
                    <View style={styles.np_header_box}>
                        <Text style={styles.np_text_header}>
                            Add Supporting Evidence (Optional)
                        </Text>
                        <Text style={styles.np_text_sub_header}>
                            Upload photos, videos, or audio to help explain your
                            issue.
                        </Text>
                    </View>
                    <AttachmentForm
                        {...{
                            ticketId: ticketId?.id,
                            ticketRef: ticketId?.ref,
                            validateIssueForm: () =>
                                issueFormRef.current?.() ??
                                Promise.resolve(false),
                            scrollToIssueForm: scrollToTop,
                        }}
                    />
                    {isAttachmentDisabled && (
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
