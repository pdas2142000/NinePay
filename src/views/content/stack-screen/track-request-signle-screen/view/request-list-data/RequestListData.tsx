import React from 'react';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import { navigate } from '../../../../../../navigation/navigationService';
import ListItemData from '@comp/listItem-data/ListItemData';
import { formatDate, formatText } from '../../../../../../utils';
import PluseButton from '@comp/pluse-button/PluseButton';
import { RequestListDataProps } from '../../model/trackRequestSingle.model';

const RequestListData: React.FC<RequestListDataProps> = ({
    ListData,
    getStatusColor,
    type,
}) => {
    // item?.rechargeRequestId
    return (
        <AnimatedFlatList
            data={ListData || []}
            keyExtractor={(_, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
                return (
                    <ListItem
                        {...{
                            onPress: () => {
                                navigate('TrackDetailsScreen', {
                                    id:
                                        type === 'RECHARGE'
                                            ? item?.rechargeRequestId 
                                            : type === 'SUPPORT'
                                            ? item?.ticketId
                                            : null,
                                    ref: item?.ticketRef,
                                    type,
                                }); 
                            },
                        }}
                    >
                        <ListItemData
                            {...{
                                title: formatText(
                                    item?.category ?? item?.paymentMode,
                                ),
                                discription: formatText(
                                    item?.subCategory ??
                                        item?.customeRechargeRequestId,
                                ),
                                other: formatDate(
                                    item?.createdAt,
                                    'Do MMMM YYYY',
                                ),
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
                );
            }}
            scrollEnabled={false}
            itemSpacing={15}
        />
    );
};

export default RequestListData;
