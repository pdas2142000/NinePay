import useScrollHandler from '@hooks/useScrollHandler';

/**
 * Owns the scroll state for the Services tab. Keeping it in a viewmodel makes
 * the screen ready for future service-list data without mixing logic into UI.
 */
const useServicesViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    /** Values consumed by the Services screen's ContentLayout. */
    return {
        /** Animated scroll position used by the shared screen header. */
        scrollY,
        /** Scroll event handler passed to ContentLayout. */
        onScroll,
        /** Ref attached to the screen's scroll container. */
        scrollRef,
    };
};

export default useServicesViewModel;
