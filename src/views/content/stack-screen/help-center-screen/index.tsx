/**React Imports */
import { Text, View } from 'react-native';
import React, { useState } from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import IssueDetailsForm from './IssueDetailsForm';
import AttachmentForm from './AttachmentForm';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useScrollHandler from '@hooks/useScrollHandler';

/**Main Export */
const HelpCenterScreen: React.FC = () => {
    const [isAttachmentShow, setIsAttachmentShow] = useState<boolean>(false);

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [ticketId, setTicketId] = useState<string | null>('');

    console.log('object', ticketId);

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
            <>
                <View style={styles.np_header_box}>
                    <Text style={styles.np_text_header}>
                        {isAttachmentShow
                            ? 'Add Supporting Evidence (Optional)'
                            : 'Tell Us About Your Issue'}
                    </Text>
                    <Text style={styles.np_text_sub_header}>
                        {isAttachmentShow
                            ? 'Upload photos, videos, or audio to help explain your issue.'
                            : 'Select a category and subcategory, then briefly describe your issue.'}
                    </Text>
                </View>
                {isAttachmentShow ? (
                    <AttachmentForm 
                        {...{
                            ticketId
                        }}
                    />
                ) : (
                    <IssueDetailsForm
                        {...{
                            setIsAttachmentShow,
                            setTicketId,
                        }}
                    />
                )}
            </>
        </ContentLayout>
    );
};

export default HelpCenterScreen;
