/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import ImageContent from '../image';
import VideoPlayerContent from '../video';
import PlayerContent from '../audio';

/**Styles */
import { ms } from '@theme';

interface AttachmentViewProps {
    // type: AttachmentModalType | null | 'image/jpeg';
    type: string | null;
    url: string | null;
}

const AttachmentView: React.FC<AttachmentViewProps> = ({ type, url }) => {
    if (!type) return null;

    return (
        <View style={{ padding: ms(16) }}>
            {type === 'IMAGE' || type.startsWith('image/') ? (
                <ImageContent
                    {...{
                        url: url ?? '',
                    }}
                />
            ) : type === 'VIDEO' || type.startsWith('video/') ? (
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
