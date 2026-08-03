/**Liabary */
import { useRoute } from '@react-navigation/native';

/**Icons */
// import PhotoIcon from '@svgs/help-centre/photo.svg';
// import VideoIcon from '@svgs/help-centre/video.svg';
// import MicIcon from '@svgs/help-centre/mic.svg';

/**Local Imports */
import { TrackRequestRouteProp } from '../model/trackRequestSingle.model';

/**Hooks */

/**Mian Export */
import useScrollHandler from '@hooks/useScrollHandler';
const useTrackRequestSingleScreenViewModel = () => {
    const { params } = useRoute<TrackRequestRouteProp>();
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
        screenName: params?.header,
    };
};

export default useTrackRequestSingleScreenViewModel;
