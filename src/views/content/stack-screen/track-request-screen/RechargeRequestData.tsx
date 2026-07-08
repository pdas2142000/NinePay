import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';
import PluseButton from '@comp/pluse-button/PluseButton';
import { RechargeRequestItem } from '@models/content-models/track-request/trackRequest.model';
import { navigate } from '../../../../navigation/navigationService';
import { formatDate, formatText } from '../../../../utils';

interface RechargeRequestDataProps {
    PagedRechargeRequestData: RechargeRequestItem[] | undefined;
    getStatusColor: (status: string) => string;
}
const RechargeRequestData: React.FC<RechargeRequestDataProps> = ({
    PagedRechargeRequestData,
    getStatusColor,
}) => {
    return (
        <AnimatedFlatList
            data={PagedRechargeRequestData || []}
            keyExtractor={(item) => item?.rechargeRequestId?.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
                <ListItem
                    {...{
                        onPress: () => {
                            navigate('TrackRequestSingleScreen', {
                                id: item?.rechargeRequestId,
                                type: 'recharge',
                            });
                        },
                    }}
                >
                    <ListItemData
                        {...{
                            title: item?.paymentMode,
                            discription: formatText(item?.transactionId),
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

export default RechargeRequestData;
