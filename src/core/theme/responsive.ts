/** React Imports */
import { Dimensions, useWindowDimensions } from 'react-native';

/** Library*/
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import DeviceInfo from 'react-native-device-info';

export const BREAKPOINTS = {
    smallPhone: 362,
    phone: 600,
    tablet: 768,
    largeTablet: 1024,
} as const;

type ResponsiveValues<T> = {
    smallPhone?: T;
    phone: T;
    tablet?: T;
    largeTablet?: T;
};

const getWindow = () => Dimensions.get('window');
const { width } = getWindow();

export const hs = (size: number) => scale(size);
export const vs = (size: number) => verticalScale(size);
export const ms = (size: number, factor: number = 0.5) =>
    moderateScale(size, factor);

/** Convert a percentage into the current window width or height. */
export const wp = (percentage: number) =>
    (getWindow().width * percentage) / 100;

export const hp = (percentage: number) =>
    (getWindow().height * percentage) / 100;

/** Keep a responsive value inside safe minimum and maximum limits. */
export const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);

/**
 * Pick a value from the current window width.
 * Useful in StyleSheet files where a React hook cannot be used.
 */
export const responsiveValue = <T>({
    smallPhone,
    phone,
    tablet,
    largeTablet,
}: ResponsiveValues<T>): T => {
    const currentWidth = getWindow().width;

    if (currentWidth >= BREAKPOINTS.largeTablet && largeTablet !== undefined) {
        return largeTablet;
    }

    if (currentWidth >= BREAKPOINTS.tablet && tablet !== undefined) {
        return tablet;
    }

    if (currentWidth < BREAKPOINTS.smallPhone && smallPhone !== undefined) {
        return smallPhone;
    }

    return phone;
};

export const isTab = DeviceInfo.isTablet();

export const isSmallDevice = width < BREAKPOINTS.smallPhone;

export const IconProps = (size: number) => {
    return {
        width: ms(size),
        height: ms(size),
    };
};

/**
 * Reactive dimensions for components that must update after rotation,
 * split-screen resizing, or foldable-device size changes.
 */
export const useResponsive = () => {
    const { width: windowWidth, height: windowHeight, fontScale } =
        useWindowDimensions();

    const isLandscape = windowWidth > windowHeight;
    const isSmallPhone = windowWidth < BREAKPOINTS.smallPhone;
    const isTablet = windowWidth >= BREAKPOINTS.tablet;
    const isLargeTablet = windowWidth >= BREAKPOINTS.largeTablet;

    const select = <T>(values: ResponsiveValues<T>): T => {
        if (isLargeTablet && values.largeTablet !== undefined) {
            return values.largeTablet;
        }

        if (isTablet && values.tablet !== undefined) {
            return values.tablet;
        }

        if (isSmallPhone && values.smallPhone !== undefined) {
            return values.smallPhone;
        }

        return values.phone;
    };

    return {
        width: windowWidth,
        height: windowHeight,
        fontScale,
        isLandscape,
        isPortrait: !isLandscape,
        isSmallPhone,
        isTablet,
        isLargeTablet,
        wp: (percentage: number) => (windowWidth * percentage) / 100,
        hp: (percentage: number) => (windowHeight * percentage) / 100,
        select,
    };
};

export const isUat = DeviceInfo.getBundleId() === 'com.ninepayuat';

export const role = 'ROLE';
