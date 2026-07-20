import { View } from 'react-native';
import React from 'react';
import { AttachmentModalType } from '../../../models/content-models/track-request/TrackRequestSingle.model';
import { ms } from '../../../theme';
import ImageContent from '../image-content/ImageContent';
import VideoPlayerContent from '../video-player-content/VideoPlayerContent';
import PlayerContent from '../player-content/PlayerContent';

interface AttachmentViewProps {
    type: AttachmentModalType | null | 'image/jpeg';
    url: string | null;
}

const AttachmentView: React.FC<AttachmentViewProps> = ({ type, url }) => {
    if (!type) return null;

    console.log('object', type);

    return (
        <View style={{ padding: ms(16) }}>
            {type === 'IMAGE' || type === 'image/jpeg' ? (
                <ImageContent
                    {...{
                        url: url ?? '',
                    }}
                />
            ) : type === 'VIDEO' ? (
                <VideoPlayerContent
                    {...{
                        url: url ?? '',
                    }}
                />
            ) : (
                <PlayerContent
                    {...{
                        url: url ?? '',
                    }}
                />
            )}
        </View>
    );
};

export default AttachmentView;
