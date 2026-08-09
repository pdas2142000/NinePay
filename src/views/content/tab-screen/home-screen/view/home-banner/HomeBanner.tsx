/**React Imports */
import { StyleSheet, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeBannerStyles as styles } from './HomeBannerStyles';
import useHomeBannerViewModels from '../../../../../../viewmodels/content-viewmodels/home/useHomeBannerViewModels';

/**Components */
import ImageBox from '../../../../../../components/common/image-box/ImageBox';

/**Icons */
import ApprovedWalletContent from './ApprovedWalletContent';
import PendingWalletContent from './PendingWalletContent';

/**Liabarys */
import Animated from 'react-native-reanimated';
import { GestureDetector } from 'react-native-gesture-handler';

interface HomeBannerProps {
    homeBannerData: any;
}
/**Main Export */
const HomeBanner: React.FC<HomeBannerProps> = ({
    homeBannerData,
}: HomeBannerProps) => {
    const {
        currentIndex,
        BannerImage,
        panGesture,
        fadeAnimatedStyle,
        isFirstBannerLoad,
        walletDetails,
    } = useHomeBannerViewModels(homeBannerData);

    return (
        <GestureDetector gesture={panGesture}>
            <View style={styles.np_container}>
                {/* Animated Banner Image */}
                <Animated.View
                    style={[StyleSheet.absoluteFill, fadeAnimatedStyle]}
                >
                    <ImageBox
                        {...{
                            source: BannerImage[currentIndex].source,
                            resizeMode: 'stretch',
                        }}
                    />
                </Animated.View>

                {/* Overlay */}
                <View style={styles.np_swapper_box}>
                    {BannerImage[currentIndex].id === 1 && (
                        <>
                            {walletDetails?.walletUserStatus === 'APPROVED' ? (
                                <ApprovedWalletContent
                                    {...{
                                        shouldAnimate: isFirstBannerLoad,
                                    }}
                                />
                            ) : (
                                <PendingWalletContent
                                    {...{
                                        shouldAnimate: isFirstBannerLoad,
                                        WalletStatus:
                                            walletDetails?.walletUserStatus,
                                    }}
                                />
                            )}
                        </>
                    )}
                    
                    {/* Indicators */}
                    <View style={styles.np_indicator_container}>
                        {BannerImage.length > 1 &&
                            BannerImage.map((_, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.np_indicator,
                                        currentIndex === index &&
                                            styles.np_active_indicator,
                                    ]}
                                />
                            ))}
                    </View>
                </View>
            </View>
        </GestureDetector>
    );
};

export default HomeBanner;
