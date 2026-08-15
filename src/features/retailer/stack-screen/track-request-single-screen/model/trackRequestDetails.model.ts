/**Library */
import { RouteProp } from '@react-navigation/native';

type TrackRequestSingleRouteParams = {
    id: string;
    ref?: string;
    type: 'support' | 'withdraw' | 'recharge';
};

export type RouteParams = RouteProp<
    { TrackRequestSingleScreen: TrackRequestSingleRouteParams },
    'TrackRequestSingleScreen'
>;

export type AttachmentModalType = 'IMAGE' | 'VIDEO' | 'AUDIO' | 'image/jpeg';

export interface attachmentDataType {
    attachmentId: string;
    fileType: string;
    label: string;
    Icon?: React.ComponentType<any>;
    size?: number;
    fileName: string;
    fileSize: string;
}

export interface IssueInfoBoxProps {
    title: string;
    value: string;
}

/**
 * single get request
 */
export interface listItemDataProps {
    data?: attachmentDataType;
    isFetching: boolean;
    loadingAttachmentId: string | null;
}
