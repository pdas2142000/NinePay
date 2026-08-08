/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { InfoBannerStyles as styles } from './style';
import { colors, IconProps } from '../../../theme';

/**Components */
import Pulse from '@comp/pluse/Pluse';
import ImageBox from '@comp/image-box/ImageBox';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Types */
interface InfoBannerProps {
    info?: string;
    isDesignParttenOne?: boolean;
    isDesignParttenTwo?: boolean;
    Icon?: any;
    bannerColor?: string;
    iconSize?: number;
    title?: string;
    subtext?: string;
    isImage?: boolean;
    imageUrl?: string;
    onClickBanner?: () => void;
    isRightImageShow?: boolean;
}

/**Main Export */
const InfoBanner: React.FC<InfoBannerProps> = ({
    info,
    isDesignParttenOne,
    isDesignParttenTwo,
    Icon,
    bannerColor,
    iconSize = 20,
    title,
    subtext,
    isImage,
    imageUrl,
    onClickBanner,
    isRightImageShow,
}) => {
    return isDesignParttenOne ? (
        <View
            style={[
                styles.np_info_box,
                {
                    backgroundColor: bannerColor + '08',
                    borderColor: bannerColor + '0D',
                },
            ]}
        >
            <View
                style={[
                    styles.np_image_box,
                    {
                        borderColor: bannerColor + '0D',
                        backgroundColor: bannerColor + '1A',
                    },
                ]}
            >
                {isImage ? (
                    <ImageBox
                        {...{
                            source: imageUrl,
                            resizeMode: 'contain',
                        }}
                    />
                ) : (
                    <Icon {...IconProps(iconSize)} fill={bannerColor} />
                )}
            </View>
            <View style={styles.np_banner_text_box}>
                {title && <Text style={styles.np_status_text}>{title}</Text>}
                {subtext && (
                    <Text style={styles.np_status_sub_text}>{subtext}</Text>
                )}
            </View>
        </View>
    ) : isDesignParttenTwo ? (
        <TouchableOpacity
            style={[
                styles.np_info_box,
                {
                    backgroundColor: bannerColor + '08',
                    borderColor: bannerColor + '0D',
                    justifyContent: 'space-between',
                },
            ]}
            onPress={onClickBanner}
            activeOpacity={0.8}
        >
            <View style={styles.np_info_wrapper}>
                <View
                    style={[
                        styles.np_image_box,
                        {
                            borderColor: bannerColor + '0D',
                            backgroundColor: bannerColor + '0D',
                        },
                    ]}
                >
                    {isImage ? (
                        <ImageBox
                            {...{
                                source: imageUrl,
                                resizeMode: 'contain',
                            }}
                        />
                    ) : (
                        <Icon {...IconProps(iconSize)} fill={bannerColor} />
                    )}
                </View>
                <View style={styles.np_banner_text_box}>
                    {title && (
                        <Text style={styles.np_status_text}>{title}</Text>
                    )}
                    {subtext && (
                        <Text style={styles.np_status_sub_text}>{subtext}</Text>
                    )}
                </View>
            </View>
            {isRightImageShow ? (
                <View style={styles.np_info_image_box}>
                    <ImageBox
                        {...{
                            source: imageUrl,
                            resizeMode: 'cover',
                        }}
                    />
                </View>
            ) : (
                <RightIcon {...IconProps(18)} fill={colors.np_primary} />
            )}
        </TouchableOpacity>
    ) : (
        <View style={styles.np_info_footer_box}>
            <Pulse color={colors.np_primary} />
            <View style={styles.np_info_text_box}>
                <Text style={styles.np_info_footer_text}>{info}</Text>
            </View>
        </View>
    );
};

export default InfoBanner;
