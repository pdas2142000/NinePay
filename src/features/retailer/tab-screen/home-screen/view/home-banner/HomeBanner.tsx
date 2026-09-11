/**React Imports */
import React, { useMemo } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

/**Libraries */
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Local Import */
import { HomeBannerStyles as styles } from './styles';
import useHomeBannerViewModel from '../../viewmodel/useHomeBannerViewModel';
import ApprovedWalletContent from './ApprovedWalletContent';
import PendingWalletContent from './PendingWalletContent';

/**Components */
import ImageBox from '@comp/image-box';

/**Styles */
import { ms } from '@theme';

/**Main Export */
const HomeBanner: React.FC = () => {
    const insets = useSafeAreaInsets();
    const {
        currentIndex,
        BannerImage,
        handleBannerSwipe,
        fadeAnimatedStyle,
        isFirstBannerLoad,
        walletDetails,
    } = useHomeBannerViewModel([]);

    const isWalletBanner = BannerImage[currentIndex].id === 1;
    const isWalletBlocked =
        walletDetails?.walletUserStatus === 'APPROVED' &&
        walletDetails?.payInWalletStatus === 'INACTIVE';

    const bannerPanResponder = useMemo(
        () =>
            PanResponder.create({
                onStartShouldSetPanResponder: () => false,
                onMoveShouldSetPanResponder: (_, gestureState) => {
                    const horizontalDistance = Math.abs(gestureState.dx);
                    const verticalDistance = Math.abs(gestureState.dy);

                    return (
                        horizontalDistance > 12 &&
                        horizontalDistance > verticalDistance * 1.25
                    );
                },
                onPanResponderRelease: (_, gestureState) => {
                    handleBannerSwipe(gestureState.dx);
                },
            }),
        [handleBannerSwipe],
    );

    return (
        <View
            style={[
                styles.np_container,
                { height: ms(isWalletBlocked ? 254 : 238) + insets.top },
            ]}
            {...bannerPanResponder.panHandlers}
        >
            <Animated.View style={[StyleSheet.absoluteFill, fadeAnimatedStyle]}>
                {isWalletBanner ? (
                    <LinearGradient
                        colors={['#070D5B', '#252C7B', '#5558E8']}
                        locations={[0, 0.56, 1]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    >
                        <View style={styles.np_decor_circle_one} />
                        <View style={styles.np_decor_circle_two} />
                        <View style={styles.np_decor_circle_three} />
                        <LinearGradient
                            colors={[
                                'rgba(255,255,255,0)',
                                'rgba(255,255,255,0.10)',
                                'rgba(255,255,255,0)',
                            ]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.np_banner_shine}
                        />
                    </LinearGradient>
                ) : (
                    <>
                        <ImageBox
                            source={BannerImage[currentIndex].source}
                            resizeMode="cover"
                        />
                        <LinearGradient
                            colors={[
                                'rgba(4,10,86,0.04)',
                                'rgba(4,10,86,0.12)',
                                'rgba(4,10,86,0.68)',
                            ]}
                            locations={[0, 0.5, 1]}
                            start={{ x: 0.5, y: 0 }}
                            end={{ x: 0.5, y: 1 }}
                            style={StyleSheet.absoluteFill}
                            pointerEvents="none"
                        />
                    </>
                )}
            </Animated.View>

            <View
                style={[
                    styles.np_content_overlay,
                    { paddingTop: insets.top + ms(13) },
                ]}
            >
                {walletDetails?.walletUserStatus === 'APPROVED' ? (
                    <ApprovedWalletContent shouldAnimate={isFirstBannerLoad} />
                ) : (
                    isWalletBanner && (
                        <PendingWalletContent
                            shouldAnimate={isFirstBannerLoad}
                            WalletStatus={walletDetails?.walletUserStatus}
                        />
                    )
                )}
            </View>

            {BannerImage.length > 1 && (
                <View style={styles.np_indicator_container}>
                    {BannerImage.map((banner, index) => (
                        <View
                            key={banner.id}
                            style={[
                                styles.np_indicator,
                                currentIndex === index &&
                                    styles.np_active_indicator,
                            ]}
                        />
                    ))}
                </View>
            )}
        </View>
    );
};

export default HomeBanner;
