/** React Imports */
import { useCallback, useEffect, useRef, useState } from 'react';

/** Liabary */
import { Gesture } from 'react-native-gesture-handler';
import {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';
import { useWallet } from '../../../context/wallet-context/WalletContext';

/**Main Export */
const useHomeBannerViewModels = () => {
    /**
     * STATE: Current visible banner index
     * Controls which banner image is currently displayed.
     */
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    /**
     * STATE: First banner load flag
     * Prevents auto sliding on first load.
     */
    const [isFirstBannerLoad, setIsFirstBannerLoad] = useState(true);

    const { walletDetails } = useWallet();

    /**
     * EFFECT: First banner load handler
     * Auto slides banner on first load.
     */
    useEffect(() => {
        if (currentIndex === 0 && isFirstBannerLoad) {
            const timer = setTimeout(() => {
                setIsFirstBannerLoad(false);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [currentIndex, isFirstBannerLoad]);

    /**
     * REF: Auto-slide interval handler
     * Stores interval ID so we can clear/reset auto sliding.
     * Uses ReturnType<typeof setInterval> for RN + Web compatibility.
     */
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    /**
     * ANIMATION VALUE: Opacity control (Reanimated Shared Value)
     * Used for fade effect when banner changes.
     */
    const opacity = useSharedValue(1);

    /**
     * BANNER DATA: List of banner images
     * Static array of images used in carousel.
     */
    const BannerImage = [
        {
            id: 1,
            source: require('@images/banner.webp'),
        },
        {
            id: 2,
            source: 'https://img.magnific.com/free-vector/modern-black-friday-holiday-sale-offer-banner-get-30-percent-price-drop-vector_1017-47794.jpg?semt=ais_hybrid&w=740&q=80',
        },
        {
            id: 3,
            source: 'https://img.magnific.com/free-vector/special-offer-modern-sale-banner-template_1017-20667.jpg?semt=ais_hybrid&w=740&q=80',
        },
        {
            id: 4,
            source: 'https://static.vecteezy.com/system/resources/thumbnails/002/826/179/small_2x/grand-opening-background-free-vector.jpg',
        },
    ];

    /**
     * ANIMATED STYLE: Fade effect binding
     * Connects shared opacity value to UI component style.
     */
    const fadeAnimatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
        };
    });

    /**
     * FADE ANIMATION: Trigger opacity transition
     * Creates smooth fade effect when switching banners.
     */
    const fadeAnimation = useCallback(() => {
        opacity.value = 0.9; // slight dim before transition
        opacity.value = withTiming(1, { duration: 400 }); // fade back in
    }, [opacity]);

    /**
     * CHANGE INDEX: Move to next/previous banner
     * Handles circular navigation:
     * - next → goes forward
     * - prev → goes backward
     * - loops around at edges
     */
    const changeIndex = useCallback(
        (direction: 'next' | 'prev') => {
            fadeAnimation();

            setCurrentIndex((prev) => {
                if (direction === 'next') {
                    return prev === BannerImage.length - 1 ? 0 : prev + 1;
                } else {
                    return prev === 0 ? BannerImage.length - 1 : prev - 1;
                }
            });
        },
        [fadeAnimation, BannerImage.length],
    );

    /**
     * RESTART AUTO SLIDE
     * Clears existing interval and starts a fresh one.
     * Used after user swipe so timing resets.
     */
    const restartAutoSlide = useCallback(() => {
        // Clear previous interval to avoid multiple running timers
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        // Start new auto-slide interval
        intervalRef.current = setInterval(() => {
            changeIndex('next');
        }, 15000);
    }, [changeIndex]);

    /**
     * EFFECT: Initialize auto slider
     * Runs once on mount:
     * - starts auto sliding
     * - cleans up interval on unmount
     */
    useEffect(() => {
        restartAutoSlide();

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [restartAutoSlide]);

    /**
     * GESTURE: Swipe detection (Pan Gesture)
     * Detects left/right swipe:
     * - left swipe → next banner
     * - right swipe → previous banner
     * Also resets auto-slide timer after swipe.
     */
    const panGesture = Gesture.Pan().onEnd((event) => {
        if (event.translationX < -80) {
            runOnJS(changeIndex)('next');
            runOnJS(restartAutoSlide)();
        } else if (event.translationX > 80) {
            runOnJS(changeIndex)('prev');
            runOnJS(restartAutoSlide)();
        }
    });

    /**
     * RETURN: Exposed values for UI layer
     */
    return {
        currentIndex, // current banner index
        changeIndex, // manual change handler (optional use)
        opacity, // shared animation value
        fadeAnimatedStyle, // animated style for UI
        panGesture, // swipe gesture handler
        BannerImage, // image list for rendering
        isFirstBannerLoad, // flag for first banner load
        walletDetails,
    };
};

export default useHomeBannerViewModels;
