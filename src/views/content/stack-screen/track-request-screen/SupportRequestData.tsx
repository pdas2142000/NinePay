/**React Imports */
import React from 'react';

/**Components */
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';
import PluseButton from '@comp/pluse-button/PluseButton';

/**Local Import */
import { navigate } from '../../../../navigation/navigationService';
import { formatDate, formatText } from '../../../../utils';
import { SupportRequestDataProps } from '@models/content-models/track-request/trackRequest.model';

const SupportRequestData: React.FC<SupportRequestDataProps> = ({
    AllTicketsData,
    getStatusColor,
}) => {
    return (
        <AnimatedFlatList
            data={AllTicketsData || []}
            keyExtractor={(item) => item?.ticketId?.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
                <ListItem
                    {...{
                        onPress: () => {
                            navigate('TrackRequestSingleScreen', {
                                id: item?.ticketId,
                                ref: item?.ticketRef,
                                type: 'support',
                            }); 
                        },
                    }}
                >
                    <ListItemData
                        {...{
                            title: formatText(item?.category),
                            discription: formatText(item?.subCategory),
                            other: formatDate(item?.createdAt, 'Do MMMM YYYY'),
                        }}
                    >
                        <PluseButton
                            {...{
                                color: getStatusColor(item?.status),
                                value: formatText(item?.status),
                            }}
                        />
                    </ListItemData>
                </ListItem>
            )}
            scrollEnabled={false}
            itemSpacing={15}
        />
    );
};

export default SupportRequestData;
