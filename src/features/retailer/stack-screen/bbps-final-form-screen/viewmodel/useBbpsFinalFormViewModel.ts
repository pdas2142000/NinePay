/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useEffect } from 'react';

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

    useEffect(() => {
        if (billerMetadata) {
            console.log('Biller metadata:', billerMetadata);
        }
    }, [billerMetadata]);

    return {
        scrollY,
        onScroll,
        scrollRef,
        biller,
        displayName,
        billerMetadata,
    };
};

export default useBbpsFinalFormViewModel;
