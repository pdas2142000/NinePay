/**React Imports */
import React, { useEffect, useMemo, useState } from 'react';
import { PanResponder, View } from 'react-native';

/**Local Import */
import { homeBannerResponse } from '../../model/home.model';
import { OfferCarouselStyles as styles } from './styles';

/**Components */
import ImageBox from '@comp/image-box';

interface OfferCarouselProps {
    offers: homeBannerResponse[];
}

const OfferCarousel: React.FC<OfferCarouselProps> = ({ offers }) => {
    const visibleOffers = offers.slice(0, 5);
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
        if (visibleOffers.length < 2) return;

        const timer = setInterval(() => {
            setCurrentIndex((index) => (index + 1) % visibleOffers.length);
        }, 8000);

        return () => clearInterval(timer);
    }, [visibleOffers.length]);

    const panResponder = useMemo(
        () =>
            PanResponder.create({
                onStartShouldSetPanResponder: () => false,
                onMoveShouldSetPanResponder: (_, gesture) =>
                    Math.abs(gesture.dx) > 12 &&
                    Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.25,
                onPanResponderRelease: (_, gesture) => {
                    if (Math.abs(gesture.dx) < 55) return;

                    setCurrentIndex((index) => {
                        if (gesture.dx < 0) {
                            return (index + 1) % visibleOffers.length;
                        }

                        return (
                            (index - 1 + visibleOffers.length) %
                            visibleOffers.length
                        );
                    });
                },
            }),
        [visibleOffers.length],
    );

    if (!visibleOffers.length) return null;

    return (
        <View style={styles.np_section}>
            {/* <View style={styles.np_heading_container}>
                <View style={styles.np_heading_accent} />
                <View>
                    <Text style={styles.np_heading}>Offers for you</Text>
                    <Text style={styles.np_heading_caption}>
                        Exclusive deals picked for you
                    </Text>
                </View>
            </View> */}
            <View style={styles.np_offer_card} {...panResponder.panHandlers}>
                <ImageBox
                    source={visibleOffers[currentIndex].presignedUrl}
                    resizeMode="cover"
                />
                {visibleOffers.length > 1 && (
                    <View style={styles.np_indicator_container}>
                        {visibleOffers.map((offer, index) => (
                            <View
                                key={offer.receiptId || index}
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
        </View>
    );
};

export default OfferCarousel;
