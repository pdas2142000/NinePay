/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Local Import */
import useDocumentViewModel from '../viewmodel/useDocumentViewModel';

/**Components */
import ContentLayout from '@layout/content-layout/ContentLayout';

/**Styles */
import { DocumentScreenStyles as styles } from './styles';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';

/**Mian Export */
const DocumentScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, documentList } =
        useDocumentViewModel();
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
                                // onPress: () => {
                                //     openModal(item, 'VIEW_NOTIFICATION');
                                // },
                                isLeftBoxShow: true,
                                data: item,
                            }}
                        >
                            <Text>helo</Text>
                            {/* <ListItemData
                                {...{
                                    title: item?.title,
                                    discription: item?.message,
                                    dateTime: timeFormatter(item?.createdAt),
                                }}
                            >
                                {modalType === 'VIEW_NOTIFICATION' &&
                                readingId === item.notificationId ? (
                                    <Spinner size={16} />
                                ) : !item.read ? (
                                    <Pulse color={colors.np_primary} />
                                ) : null}
                            </ListItemData> */}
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
