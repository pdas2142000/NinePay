/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import useHelpCenterViewModal from '../../../../viewmodels/content-viewmodels/help-center/useHelpCenterViewModal';
import IssueDetailsForm from './IssueDetailsForm';
import AttachmentForm from './AttachmentForm';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';

/**Main Export */
const HelpCenterScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        isAttachmentShow,
        setIsAttachmentShow,
    } = useHelpCenterViewModal();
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
                    <AttachmentForm />
                ) : (
                    <IssueDetailsForm
                        {...{
                            setIsAttachmentShow,
                        }}
                    />
                )}
            </>
        </ContentLayout>
    );
};

export default HelpCenterScreen;
