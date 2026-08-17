/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Local Imports */
import { useCurrentBillerMetadata } from '../api/bbpsFinalForm.query';

type BbpsFinalFormRoute = RouteProp<
    ContentStackParamList,
    'BbpsFinalFormScreen'
>;

const useBbpsFinalFormViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { biller, displayName } = useRoute<BbpsFinalFormRoute>().params;
    const { userId } = useAuth();
    const { data: billerMetadata } = useCurrentBillerMetadata(
        userId,
        biller.id,
    );

    console.log('Biller metadata:', billerMetadata);

    return {
        scrollY,
        onScroll,
        scrollRef,
        biller,
        displayName,
    };
};

export default useBbpsFinalFormViewModel;
