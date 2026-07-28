import { Text } from 'react-native';
import React from 'react';
import { DocumentScreenStyles as styles } from './styles';
import useDocumentViewModel from '../viewmodel/useDocumentViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';

const DocumentScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY } = useDocumentViewModel();
    return (
        <ContentLayout
            {...{
                screenName: 'Documents',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
            }}
        >
            <Text>helo</Text>
        </ContentLayout>
    );
};

export default DocumentScreen;
