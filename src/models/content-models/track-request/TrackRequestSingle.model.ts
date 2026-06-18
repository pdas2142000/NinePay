import { RouteProp } from '@react-navigation/native';

type TrackRequestSingleRouteParams = {
    ticketId: string;
};

export type RouteParams = RouteProp<
    { TrackRequestSingleScreen: TrackRequestSingleRouteParams },
    'TrackRequestSingleScreen'
>;
