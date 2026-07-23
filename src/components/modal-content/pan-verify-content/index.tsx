/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { PanVerifyContentStyles as styles } from './style';
import { colors, IconProps, ms } from '../../../theme';

/**Icons */
import ShildIcon from '@svgs/shield.svg';
import LockOutlineIcon from '@svgs/lock_out.svg';
import CheckedIcon from '@svgs/check-circle.svg';

/**Components */
import Pulse from '@comp/pluse/Pluse';
import Spinner from '@comp/spinner/Spinner';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import Button from '@comp/button/Button';

/**Store */
import {
    useAuthActions,
    useAuthScreen,
} from '../../../store/auth/auth.selector';

interface PanVerifyContentProps {
    isPanVerifyLoading: boolean;
    setVerifyModal: React.Dispatch<React.SetStateAction<boolean>>;
    panNumber: string;
}

const PanVerifyContent: React.FC<PanVerifyContentProps> = ({
    isPanVerifyLoading,
    setVerifyModal,
    panNumber,
}) => {
    const { setVerificationStep } = useAuthActions();
    const { formData } = useAuthScreen();

    const onContinue = () => {
        setVerificationStep('pan_number', formData?.pan_number?.data?.pan);
        setVerifyModal(false);
    };
    return (
        <View style={styles.np_container}>
            {isPanVerifyLoading ? (
                <>
                    <View style={styles.np_icon_box}>
                        <ShildIcon
                            {...IconProps(40)}
                            fill={colors.np_primary}
                        />
                        <View style={styles.np_overlay}>
                            <Pulse
                                {...{
                                    color: colors.np_primary,
                                    size: 9,
                                }}
                            />
                        </View>
                    </View>
                    <View style={styles.np_text_box}>
                        <Text style={[styles.np_header_text, styles.np_text]}>
                            Verifying PAN Card
                        </Text>
                        <Text
                            style={[styles.np_sub_header_text, styles.np_text]}
                        >
                            Plase wait while we verify your PAN Card details
                            {'\n'} with the official records.
                        </Text>
                    </View>
                    <View style={styles.np_loader_box}>
                        <Text style={styles.np_loader_text}>
                            Verifying details
                        </Text>
                        <Spinner
                            {...{
                                size: 20,
                            }}
                        />
                    </View>
                    <View style={styles.np_info_box}>
                        <LockOutlineIcon
                            {...IconProps(20)}
                            fill={colors.np_primary}
                        />
                        <Text style={styles.np_info_text}>
                            Your information is secure
                        </Text>
                    </View>
                </>
            ) : (
                <>
                    <View
                        style={[
                            styles.np_icon_box,
                            {
                                backgroundColor: colors.np_green + '0D',
                                borderColor: colors.np_green + '0D',
                            },
                        ]}
                    >
                        <ShildIcon {...IconProps(40)} fill={colors.np_green} />
                        <View style={styles.np_overlay}>
                            <CheckedIcon
                                {...IconProps(17)}
                                fill={colors.np_green}
                            />
                        </View>
                    </View>
                    <View style={styles.np_verifacation_box}>
                        <Text style={styles.np_verifacation_text}>
                            {panNumber}
                        </Text>
                        <View style={styles.np_overflow_box}>
                            <View
                                style={[
                                    styles.np_anim_box,
                                    styles.np_naim_left,
                                ]}
                            >
                                <AnimatedLottie
                                    {...{
                                        source: require('../../../assets/animation/verify_badge.json'),
                                    }}
                                />
                            </View>
                            <View
                                style={[
                                    styles.np_anim_box,
                                    styles.np_naim_right,
                                ]}
                            >
                                <AnimatedLottie
                                    {...{
                                        source: require('../../../assets/animation/verify_badge.json'),
                                    }}
                                />
                            </View>
                        </View>
                    </View>
                    <View
                        style={[
                            styles.np_info_box,
                            {
                                borderRadius: ms(100),
                                backgroundColor: colors.np_green + '0D',
                                borderColor: colors.np_green + '0D',
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.np_info_text,
                                { color: colors.np_green },
                            ]}
                        >
                            Verification successful! Your PAN is verified
                        </Text>
                    </View>
                    <View style={styles.np_button_box}>
                        <Button
                            {...{
                                title: 'Continue',
                                onPress: onContinue,
                            }}
                        />
                    </View>
                </>
            )}
        </View>
    );
};

export default PanVerifyContent;
