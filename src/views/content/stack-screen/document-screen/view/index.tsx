/**React Imports */
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

/**Local Import */
import useDocumentViewModel from '../viewmodel/useDocumentViewModel';

/**Components */
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';

/**Styles */
import { colors, IconProps } from '../../../../../theme';
import { DocumentScreenStyles as styles } from './styles';

/**Icons */
import DownloadIcon from '@svgs/download.svg';

/**Mian Export */
const DocumentScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        documentList,
        downloadDocument,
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
            <View>
                <AnimatedFlatList
                    data={documentList || []}
                    keyExtractor={(item) => item?.id?.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <ListItem
                            {...{
                                isLeftBoxShow: true,
                                data: item,
                            }}
                        >
                            <ListItemData
                                {...{
                                    title: item?.name,
                                }}
                            >
                                <View>
                                    <TouchableOpacity
                                        style={styles.np_box_button}
                                        onPress={async () => {
                                            const result =
                                                await downloadDocument(
                                                    item.url,
                                                    item.documentType, // optional custom file name
                                                );

                                            if (result.success) {
                                                console.log(
                                                    'Downloaded:',
                                                    result.filePath,
                                                );
                                                // Show success toast here
                                            } else {
                                                console.log(result.error);
                                                // Show error toast here
                                            }
                                        }}
                                    >
                                        <DownloadIcon
                                            {...IconProps(20)}
                                            fill={colors.np_primary}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </ListItemData>
                        </ListItem>
                    )}
                    scrollEnabled={false}
                    itemSpacing={15}
                />
            </View>
        </ContentLayout>
    );
};

export default DocumentScreen;
