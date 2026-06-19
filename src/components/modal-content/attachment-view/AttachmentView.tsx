import { View } from 'react-native';
import React from 'react';
import { AttachmentModalType } from '../../../models/content-models/track-request/TrackRequestSingle.model';
import { ms } from '../../../theme';
import ImageContent from '../image-content/ImageContent';
import VideoPlayerContent from '../video-player-content/VideoPlayerContent';
import PlayerContent from '../player-content/PlayerContent';

interface AttachmentViewProps {
    type: AttachmentModalType | null;
}

const AttachmentView: React.FC<AttachmentViewProps> = ({ type }) => {
    if (!type) return null;

    const imageUrl =
        'https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80';
    const videoUrl = 'https://www.w3schools.com/html/mov_bbb.mp4';
    const audioUrl =
        'https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3';

    return (
        <View style={{ padding: ms(16) }}>
            {type === 'Photo' ? (
                <ImageContent
                    {...{
                        url: imageUrl ?? '',
                    }}
                />
            ) : type === 'Video' ? (
                <VideoPlayerContent
                    {...{
                        url: videoUrl ?? '',
                    }}
                />
            ) : (
                <PlayerContent
                    {...{
                        url: audioUrl ?? '',
                    }}
                />
            )}
        </View>
    );
};

export default AttachmentView;
