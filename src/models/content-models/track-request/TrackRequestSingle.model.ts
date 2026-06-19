import { RouteProp } from '@react-navigation/native';

type TrackRequestSingleRouteParams = {
    ticketId: string;
    ref?: string;
};

export type RouteParams = RouteProp<
    { TrackRequestSingleScreen: TrackRequestSingleRouteParams },
    'TrackRequestSingleScreen'
>;

export type AttachmentModalType = 'Photo' | 'Video' | 'Audio';

export interface attachmentDataType {
    label: AttachmentModalType;
    Icon?: React.ComponentType<any>;
    size?: number;
    fileName?: string;
    fileSize?: string;
}

export type TimelineItem = {
    id: string;
    title: string;
    description: string;
    icon: string;
    active?: boolean;
};

export interface ProgresRequestProps {
    ProgressData: TimelineItem[];
}

export interface TimelineItemViewProps {
    item: TimelineItem;
    isLast: boolean;
}
