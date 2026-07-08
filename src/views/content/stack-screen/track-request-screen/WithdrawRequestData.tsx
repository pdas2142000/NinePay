/**Components */
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';
import PluseButton from '@comp/pluse-button/PluseButton';

/**Local Import */
import { WithdrawRequestItem } from '@models/content-models/track-request/trackRequest.model';
import { navigate } from '../../../../navigation/navigationService';
import { formatDate, formatText } from '../../../../utils';

interface WithdrawRequestDataProps {
    PagedWithdrawRequestData: WithdrawRequestItem[] | undefined;
    getStatusColor: (status: string) => string;
}

const WithdrawRequestData: React.FC<WithdrawRequestDataProps> = ({
    PagedWithdrawRequestData,
    getStatusColor,
}) => {
    return (
        <AnimatedFlatList
            data={PagedWithdrawRequestData || []}
            keyExtractor={(item) => item?.customeWithdrawRequestId?.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
                <ListItem
                    {...{
                        onPress: () => {
                            navigate('TrackRequestSingleScreen', {
                                id: item?.customeWithdrawRequestId,
                                type: 'withdraw',
                            });
                        },
                    }}
                >
                    <ListItemData
                        {...{
                            title: formatText(item?.bankName),
                            discription: formatText(item?.accountNumber),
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

export default WithdrawRequestData;
