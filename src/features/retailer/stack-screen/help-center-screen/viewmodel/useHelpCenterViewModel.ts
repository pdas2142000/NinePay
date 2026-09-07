/**React Imports */
import { useCallback, useEffect, useRef, useState } from 'react';

/**Library */
import { useNavigation, useRoute } from '@react-navigation/native';

/**Local Import */
import { HelpCenterRouteProp, TicketIdState } from '../model/helpCenter.model';
import { useSingleTicketDetails } from '@features/retailer/stack-screen/track-request-screen/api/trackRequest.query';

/**Hooks */
import { useScrollHandler } from '@hooks';

const useHelpCenterViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [isAttachmentDisabled, setIsAttachmentDisabled] =
        useState<boolean>(true);
    const [ticketId, setTicketId] = useState<TicketIdState>({
        id: null,
        ref: null,
    });

    const Navigation = useNavigation<any>();

    /**
     * Ref for issue form validation
     */
    const issueFormRef = useRef<(() => Promise<boolean>) | null>(null);

    /**
     * Route
     */
    const { params } = useRoute<HelpCenterRouteProp>();

    /**
     * Params from route
     */
    const DraftTicketId = params?.ticketId as string | null;

    const { data: singleTicketData } = useSingleTicketDetails(
        DraftTicketId ?? '',
        'support',
    );

    useEffect(() => {
        if (
            !DraftTicketId ||
            singleTicketData?.ticketId !== DraftTicketId ||
            singleTicketData.status !== 'DRAFT'
        ) {
            return;
        }

        setTicketId({
            id: singleTicketData.ticketId,
            ref: singleTicketData.ticketRef,
        });
        setIsAttachmentDisabled(false);
    }, [DraftTicketId, singleTicketData]);

    const scrollToTop = useCallback(() => {
        scrollRef.current?.scrollTo({ 
            y: 0,
            animated: true,
        });
    }, [scrollRef]);

    const onBackNavigate = () => {
        Navigation.popToTop();
        Navigation.navigate('ProfileScreen');
    };

    return {
        scrollY,
        onScroll,
        scrollRef,
        ticketId,
        setTicketId,
        isAttachmentDisabled,
        setIsAttachmentDisabled,
        issueFormRef,
        scrollToTop,
        singleTicketData,
        draftId: DraftTicketId,
        onBackNavigate,
    };
};

export default useHelpCenterViewModel;
