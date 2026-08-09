/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Local Import */
import {
    listItemDataProps,
    ServiceRequestType,
} from '../model/trackRequest.model';
import useTrackRequestViewModel from '../viewmodel/useTrackRequestViewModel';

/**Components */
import ListItem from '@comp/list-item/ListItem';
import ContentLayout from '@layout/content-layout/ContentLayout';

/**Styles */
import { colors, IconProps } from '../../../../../theme';
import { TrackRequestScreenStyles as styles } from './styles';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

const TrackRequestScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, serviceRequests } =
        useTrackRequestViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Track Request',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                }}
            >
                <View style={styles.np_content_wrapper}>
                    {serviceRequests?.map(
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

export default TrackRequestScreen;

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
