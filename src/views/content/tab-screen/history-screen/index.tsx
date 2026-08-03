/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryScreenStyles as styles } from './styles';
import useHistoryScreenViewModel from '@viewmodels/content-viewmodels/history/useHistoryScreenViewModel';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import { colors, IconProps } from '../../../../theme';
/**Icons */
import RightIcon from '@svgs/angle-right.svg';
import {
    listItemDataProps,
    ServiceRequestType,
} from '@screens/content/stack-screen/track-request-screen/model/trackRequest.model';
import ListItem from '@comp/list-item/ListItem';

/**Main Export */
const HistoryScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, serviceHistory } =
        useHistoryScreenViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'History',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    contentStyle: styles.np_content_container,
                }}
            >
                <View style={styles.np_content_wrapper}>
                    {serviceHistory?.map(
                        (item: ServiceRequestType, index: number) => {
                            return (
                                <ListItem
                                    key={index}
                                    {...{
                                        data: item,
                                        onPress: () => item?.action?.(),
                                        isLeftBoxShow: true,
                                    }}
                                >
                                    <ListData
                                        {...{
                                            title: item?.title,
                                            subText: item?.subText,
                                        }}
                                    />
                                </ListItem>
                            );
                        },
                    )}
                </View>
            </ContentLayout>
        </>
    );
};

export default HistoryScreen;

const ListData: React.FC<listItemDataProps> = ({ title, subText }) => {
    return (
        <View style={styles.np_list_item_box}>
            <View style={styles.np_file_name_box}>
                <Text style={styles.np_file_name_text}>{title}</Text>
                <Text style={styles.np_file_size_text}>{subText}</Text>
            </View>
            <RightIcon {...IconProps(20)} fill={colors.np_primary} />
        </View>
    );
};
