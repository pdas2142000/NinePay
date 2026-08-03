import useScrollHandler from '@hooks/useScrollHandler';
import {
    HelpCenterRouteProp,
    TicketIdState,
} from '@models/content-models/help-center/helpCenter.model';
import { useCallback, useRef, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSingleTicketDetails } from '@services/content/track-request/trackRequest.query';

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
    );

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
