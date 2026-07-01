import { View, Text } from 'react-native';
import React from 'react';
import { InfoBannerStyles as styles } from './style';
import Pulse from '@comp/pluse/Pluse';
import { colors } from '../../../theme';

interface InfoBannerProps {
    info: string;
}

const InfoBanner: React.FC<InfoBannerProps> = ({ info }) => {
    return (
        <View style={styles.np_info_footer_box}>
            <Pulse
                {...{
                    color: colors.np_primary,
                }}
            />
            <View style={styles.np_info_text_box}>
                <Text style={styles.np_info_footer_text}>{info}</Text>
            </View>
        </View>
    );
};

export default InfoBanner;
