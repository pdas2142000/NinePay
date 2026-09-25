/**React Imports */
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';

/**Libraries */
import DeviceInfo from 'react-native-device-info';

/**Local Import */
import useContactUsViewModel from '../viewmodel/useContactUsViewModel';

/**Components */
import { ContentLayout } from '@layout';
import SectionHeader from '@comp/section-header';
import ActionListCard from '@comp/action-list-card';
import IntroBanner from '@comp/intro-banner';
import NoticeCard from '@comp/notice-card';

/**Icons */
import SupportIcon from '@svgs/user-headset.svg';
import ShieldIcon from '@svgs/shield-check.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { ContactUsScreenStyles as styles } from './styles';

const contactHelperText: Record<string, string> = {
    email: 'Send us a detailed message',
    call: 'Speak directly with support',
    whatsapp: 'Start a quick conversation',
};

const ContactUsScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, contactOption, handdleClickAction } =
        useContactUsViewModel();

    useEffect(() => {
        let isMounted = true;

        const logDeviceInformation = async () => {
            try {
                const [
                    deviceName,
                    uniqueId,
                    manufacturer,
                    buildId,
                    apiLevel,
                    ipAddress,
                    carrier,
                    totalMemory,
                ] = await Promise.all([
                    DeviceInfo.getDeviceName(),
                    DeviceInfo.getUniqueId(),
                    DeviceInfo.getManufacturer(),
                    DeviceInfo.getBuildId(),
                    DeviceInfo.getApiLevel(),
                    DeviceInfo.getIpAddress(),
                    DeviceInfo.getCarrier(),
                    DeviceInfo.getTotalMemory(),
                ]);

                if (!isMounted) return;

                console.log('[ContactUsScreen] Device information:', {
                    deviceName,
                    uniqueId,
                    manufacturer,
                    brand: DeviceInfo.getBrand(),
                    model: DeviceInfo.getModel(),
                    deviceId: DeviceInfo.getDeviceId(),
                    systemName: DeviceInfo.getSystemName(),
                    systemVersion: DeviceInfo.getSystemVersion(),
                    apiLevel,
                    buildId,
                    bundleId: DeviceInfo.getBundleId(),
                    appVersion: DeviceInfo.getVersion(),
                    readableAppVersion: DeviceInfo.getReadableVersion(),
                    ipAddress,
                    carrier,
                    totalMemory,
                    isTablet: DeviceInfo.isTablet(),
                    hasNotch: DeviceInfo.hasNotch(),
                });
            } catch (error) {
                console.log(
                    '[ContactUsScreen] Device information error:',
                    error,
                );
            }
        };

        logDeviceInformation();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <ContentLayout
            screenName="Contact Us"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            isScreenBack
        >
            <IntroBanner
                title="We're here to help"
                description="Choose the channel that works best for you. Our support team will help resolve your query."
                icon={<SupportIcon {...IconProps(20)} fill={colors.np_white} />}
            />

            <SectionHeader
                title="Contact Support"
                subtitle="Select a preferred contact method"
                style={styles.np_section_heading}
            />

            <View style={styles.np_list_box}>
                {contactOption.map((item) => {
                    const Icon = item.Icon;
                    const isWhatsApp = item.type === 'whatsapp';

                    return (
                        <ActionListCard
                            key={item.type}
                            title={item.title}
                            onPress={() => handdleClickAction(item.action)}
                            accessibilityLabel={`${item.title}: ${item.value}`}
                            leadingStyle={
                                isWhatsApp
                                    ? styles.np_contact_icon_whatsapp
                                    : undefined
                            }
                            leading={
                                <Icon
                                    {...IconProps(item.size)}
                                    fill={
                                        isWhatsApp
                                            ? colors.np_green
                                            : colors.np_primary
                                    }
                                />
                            }
                            titleAccessory={
                                <View
                                    style={[
                                        styles.np_channel_badge,
                                        isWhatsApp &&
                                            styles.np_channel_badge_whatsapp,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.np_channel_text,
                                            isWhatsApp &&
                                                styles.np_channel_text_whatsapp,
                                        ]}
                                    >
                                        {item.type.toUpperCase()}
                                    </Text>
                                </View>
                            }
                            subtitleContent={
                                <View>
                                    <Text
                                        style={styles.np_contact_value}
                                        numberOfLines={1}
                                        adjustsFontSizeToFit
                                        minimumFontScale={0.85}
                                    >
                                        {item.value}
                                    </Text>
                                    <Text style={styles.np_contact_hint}>
                                        {contactHelperText[item.type]}
                                    </Text>
                                </View>
                            }
                            showChevron
                        />
                    );
                })}
            </View>

            <NoticeCard
                title="Stay secure"
                description="Never share your OTP, password, PIN, or complete banking credentials with anyone."
                style={styles.np_security_note}
                icon={
                    <ShieldIcon {...IconProps(16)} fill={colors.np_primary} />
                }
            />
        </ContentLayout>
    );
};

export default ContactUsScreen;
