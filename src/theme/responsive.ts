/**React Imports */
import { Dimensions } from 'react-native';

/** Liabary*/
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import DeviceInfo from 'react-native-device-info';

const { width } = Dimensions.get('window');

export const hs = (size: number) => scale(size);
export const vs = (size: number) => verticalScale(size);
export const ms = (size: number, factor: number = 0.5) =>
    moderateScale(size, factor);

export const isTab = DeviceInfo.isTablet();

export const isSmallDevice = width < 362;

export const IconProps = (size: number) => {
    return {
        width: ms(size),
        height: ms(size),
    };
};

export const isUat = DeviceInfo.getBundleId() === 'com.ninepayuat';

export const role = 'ROLE';
