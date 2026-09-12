/** React Imports */
import React from 'react';
import { View, Pressable } from 'react-native';

/**Local Import */
import { RegisterRoleBuilder } from '../../builder/register.builder';
import useSetRoleViewModel from '../../viewmodel/useSetRolesViewModel';
import useSocialLinksViewModel from '@features/retailer/stack-screen/social-links-screen/viewmodel/useSocialLinksViewModel';

/**Components */
import Button from '@comp/button';
import Spinner from '@comp/spinner';
import { ContentLayout } from '@layout';
import { DropdownForm } from '@formFields';
import IntroBanner from '@comp/intro-banner';
import SectionHeader from '@comp/section-header';
import { colors, IconProps } from '@theme';
import WalletIcon from '@svgs/wallet.svg';
import RoleImage from '@images/role.svg';

/**Styles */
import { SetRolesStyles as styles } from './styles';

/** Main Export */
const SetRolesScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, roleControl, onSubmit } =
        useSetRoleViewModel();
    const { links, openLink, isPending } = useSocialLinksViewModel();

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
                contentStyle: styles.np_container,
                navBackType: 'ROLE',
            }}
        >
            <View style={styles.np_container_wrapper}>
                <IntroBanner
                    title="Join NinePay"
                    description="Select the role that best describes you to continue registration."
                    icon={
                        <WalletIcon {...IconProps(21)} fill={colors.np_white} />
                    }
                />
                <View style={styles.np_form_wrapper}>
                    <>
                        {RegisterRoleBuilder(roleControl).map(
                            (item: any, index: number) => {
                                if (item.type === 'dropdown') {
                                    return (
                                        <DropdownForm key={index} {...item} />
                                    );
                                }
                                return null;
                            },
                        )}
                        <View style={styles.np_image_box}>
                            <RoleImage width="100%" height="100%" />
                        </View>
                        <View style={styles.np_text_box}>
                            <SectionHeader
                                title="Social Media Links"
                                subtitle="Follow us for the latest news and updates"
                                style={styles.np_social_heading}
                            />
                            <View style={styles.np_social_links}>
                                {isPending ? (
                                    <Spinner size={24} />
                                ) : (
                                    links.map((item) => {
                                        const Icon = item.Icon;
                                        return (
                                            <Pressable
                                                key={item.key}
                                                accessibilityRole="link"
                                                accessibilityLabel={`Open ${item.title}`}
                                                onPress={() =>
                                                    openLink(item.url)
                                                }
                                                style={({ pressed }) => [
                                                    styles.np_social_icon,
                                                    pressed &&
                                                        styles.np_social_icon_pressed,
                                                ]}
                                            >
                                                <Icon {...IconProps(24)} />
                                            </Pressable>
                                        );
                                    })
                                )}
                            </View>
                        </View>
                    </>
                </View>
                <View style={styles.np_button_box}>
                    <Button
                        {...{
                            title: 'Next',
                            onPress: onSubmit,
                            topMargin: 0,
                        }}
                    />
                </View>
            </View>
        </ContentLayout>
    );
};

export default SetRolesScreen;
