import { Text, View } from 'react-native';
import React from 'react';
import { HelpCenterStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useHelpCenterViewModal from '../../../../viewmodels/content-viewmodels/help-center/useHelpCenterViewModal';
import IssueDetailsForm from './IssueDetailsForm';

const HelpCenter: React.FC = () => {
    const { onScroll, scrollRef, scrollY } = useHelpCenterViewModal();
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
                        Tell Us About Your Issue
                    </Text>
                    <Text style={styles.np_text_sub_header}>
                        Select a category and subcategory, then briefly describe
                        your issue
                    </Text>
                </View>

                <IssueDetailsForm />
            </>
        </ContentLayout>
    );
};

export default HelpCenter;
