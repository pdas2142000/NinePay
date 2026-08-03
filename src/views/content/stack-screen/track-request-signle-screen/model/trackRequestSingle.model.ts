import { RouteProp } from '@react-navigation/native';
type TrackRequestRouteParams = {
    header: string;
};

export type TrackRequestRouteProp = RouteProp<
    { TrackRequest: TrackRequestRouteParams },
    'TrackRequest'
>;
