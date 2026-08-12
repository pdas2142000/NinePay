import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import useContactUsViewModel from '../viewmodel/useContactUsViewModel';

import { ContentLayout } from '@layout';

import { colors, IconProps } from '@theme';
import { ContactUsScreenStyles as styles } from './styles';

import RightIcon from '@svgs/angle-right.svg';
import SupportIcon from '@svgs/user-headset.svg';
import ShieldIcon from '@svgs/shield-check.svg';

const contactHelperText: Record<string, string> = {
    email: 'Send us a detailed message',
    call: 'Speak directly with support',
    whatsapp: 'Start a quick conversation',
};

const ContactUsScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, contactOption, handdleClickAction } =
        useContactUsViewModel();

    return (
        <ContentLayout
            screenName="Contact Us"
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            isScreenBack
        >
            <View style={styles.np_hero_card}>
                <View style={styles.np_decor_circle_one} />
                <View style={styles.np_decor_circle_two} />
                <View style={styles.np_decor_orbit} />
                <View style={styles.np_hero_icon}>
                    <SupportIcon {...IconProps(27)} fill={colors.np_white} />
                </View>
                <View style={styles.np_hero_copy}>
                    <Text style={styles.np_title}>We’re here to help</Text>
                    <Text style={styles.np_description}>
                        Choose the channel that works best for you. Our support
                        team will help resolve your query.
                    </Text>
                </View>
            </View>

            <View style={styles.np_section_heading}>
                <View style={styles.np_heading_accent} />
                <View>
                    <Text style={styles.np_section_title}>Contact Support</Text>
                    <Text style={styles.np_section_caption}>
                        Select a preferred contact method
                    </Text>
                </View>
            </View>

            <View style={styles.np_list_box}>
                {contactOption.map((item) => {
                    const Icon = item.Icon;
                    const isWhatsApp = item.type === 'whatsapp';

                    return (
                        <TouchableOpacity
                            key={item.type}
                            activeOpacity={0.75}
                            style={styles.np_contact_card}
                            onPress={() => handdleClickAction(item.action)}
                            accessibilityRole="button"
                            accessibilityLabel={`${item.title}: ${item.value}`}
                        >
                            <View
                                style={[
                                    styles.np_contact_icon,
                                    isWhatsApp &&
                                        styles.np_contact_icon_whatsapp,
                                ]}
                            >
                                <Icon
                                    {...IconProps(item.size)}
                                    fill={
                                        isWhatsApp
                                            ? colors.np_green
                                            : colors.np_primary
                                    }
                                />
                            </View>
                            <View style={styles.np_contact_copy}>
                                <View style={styles.np_contact_title_row}>
                                    <Text style={styles.np_contact_title}>
                                        {item.title}
                                    </Text>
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
                                </View>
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
                            <View style={styles.np_direction_box}>
                                <RightIcon
                                    {...IconProps(15)}
                                    fill={colors.np_primary}
                                />
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <View style={styles.np_security_note}>
                <View style={styles.np_security_icon}>
                    <ShieldIcon {...IconProps(16)} fill={colors.np_primary} />
                </View>
                <View style={styles.np_security_copy}>
                    <Text style={styles.np_security_title}>Stay secure</Text>
                    <Text style={styles.np_security_text}>
                        Never share your OTP, password, PIN, or complete banking
                        credentials with anyone.
                    </Text>
                </View>
            </View>
        </ContentLayout>
    );
};

export default ContactUsScreen;
