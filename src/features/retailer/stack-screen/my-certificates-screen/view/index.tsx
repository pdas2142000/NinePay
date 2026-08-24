/**React Imports */
import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

/**Icons */
import EyeIcon from '@svgs/eye.svg';
import DownloadIcon from '@svgs/download.svg';

/**Local Import */
import useDocumentViewModel from '../viewmodel/useDocumentViewModel';

/**Components */
import { ContentLayout } from '@layout';
import NoticeCard from '@comp/notice-card';
import SectionHeader from '@comp/section-header';
import InternalError from '@comp/internal-error';
import ActionListCard from '@comp/action-list-card';
import { AnimatedFlatList } from '@comp/animated-list';

/**Styles */
import { colors, IconProps } from '@theme';
import { DocumentScreenStyles as styles } from './styles';

/** Main Export */
const DocumentScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        isError,
        isLoading,
        documentList,
        downloadDocument,
        openDownloadedDocument,
        downloadingDocumentId,
        downloadedDocuments,
    } = useDocumentViewModel();
    return (
        <ContentLayout
            {...{
                screenName: 'Documents',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_content}>
                <NoticeCard
                    title="Your documents"
                    description="Access your submitted identity and business documents securely."
                    icon={
                        <DownloadIcon
                            {...IconProps(18)}
                            fill={colors.np_primary}
                        />
                    }
                    style={styles.np_notice}
                />
                <SectionHeader
                    title="Available Documents"
                    subtitle={`${documentList.length} documents linked to your account`}
                    style={styles.np_section_heading}
                />
                {isLoading ? (
                    <View style={styles.np_state_container}>
                        <ActivityIndicator
                            size="small"
                            color={colors.np_primary}
                        />
                        <Text style={styles.np_state_text}>
                            Loading your documents...
                        </Text>
                    </View>
                ) : isError ? (
                    <InternalError containerStyle={styles.np_error_state} />
                ) : documentList.length === 0 ? (
                    <View style={styles.np_state_container}>
                        <Text style={styles.np_empty_title}>
                            No documents available
                        </Text>
                        <Text style={styles.np_state_text}>
                            Your submitted documents will appear here.
                        </Text>
                    </View>
                ) : (
                    <AnimatedFlatList
                        data={documentList}
                        keyExtractor={(item) => item?.id?.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <ActionListCard
                                title={item.name}
                                subtitle={
                                    item.documentType === 'ID_CARD'
                                        ? 'Identity document'
                                        : 'Business document'
                                }
                                leading={
                                    <item.Icon
                                        {...IconProps(19)}
                                        fill={colors.np_primary}
                                    />
                                }
                                meta={
                                    <View style={styles.np_type_badge}>
                                        <Text style={styles.np_type_text}>
                                            {item.type.toUpperCase()}
                                        </Text>
                                    </View>
                                }
                                trailing={
                                    downloadedDocuments[item.id] ? (
                                        <TouchableOpacity
                                            activeOpacity={0.7}
                                            style={styles.np_box_button}
                                            accessibilityRole="button"
                                            accessibilityLabel={`Open ${item.name}`}
                                            onPress={() =>
                                                openDownloadedDocument(item)
                                            }
                                        >
                                            <EyeIcon
                                                {...IconProps(17)}
                                                fill={colors.np_primary}
                                            />
                                        </TouchableOpacity>
                                    ) : (
                                        <TouchableOpacity
                                            activeOpacity={0.7}
                                            style={styles.np_box_button}
                                            accessibilityRole="button"
                                            accessibilityLabel={`Download ${item.name}`}
                                            disabled={
                                                downloadingDocumentId !== null
                                            }
                                            onPress={() =>
                                                downloadDocument(item)
                                            }
                                        >
                                            {downloadingDocumentId ===
                                                item.id ? (
                                                <ActivityIndicator
                                                    size="small"
                                                    color={colors.np_primary}
                                                />
                                            ) : (
                                                <DownloadIcon
                                                    {...IconProps(17)}
                                                    fill={colors.np_primary}
                                                />
                                            )}
                                        </TouchableOpacity>
                                    )
                                }
                            />
                        )}
                        scrollEnabled={false}
                        itemSpacing={10}
                    />
                )}
            </View>
        </ContentLayout>
    );
};

export default DocumentScreen;