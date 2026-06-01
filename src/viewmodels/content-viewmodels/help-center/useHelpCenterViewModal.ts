import { useState } from 'react';
import useScrollHandler from '../../../hooks/useScrollHandler';

const useHelpCenterViewModal = () => {
    const [isAttachmentShow, setIsAttachmentShow] = useState<boolean>(false);

    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    return {
        scrollY,
        onScroll,
        scrollRef,
        isAttachmentShow,
        setIsAttachmentShow,
    };
};

export default useHelpCenterViewModal;
