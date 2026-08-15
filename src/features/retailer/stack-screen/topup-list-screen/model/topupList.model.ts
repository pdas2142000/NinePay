/**Library */
import { RouteProp } from '@react-navigation/native';

type TopupListRouteParams = {
    TopupList: {
        type: string;
    };
};

export type TopupListRouteProp = RouteProp<TopupListRouteParams, 'TopupList'>;

export interface RechargeRequestFilterData {
    category: string | null;
    startDate: string | null;
    endDate: string | null;
    status: string | null;
}

export interface TopupFilterData {
    startDate: string | null;
    endDate: string | null;
    status: string | null;
    rqtId: string | null;
    mode: string | null;
}

export interface TopupFilterContentProps {
    setFilterData: React.Dispatch<React.SetStateAction<TopupFilterData>>;
    setFilterModal: React.Dispatch<React.SetStateAction<boolean>>;
    filterData: TopupFilterData;
}
