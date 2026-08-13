/** React Imports */
import React from 'react';
import { View, Text } from 'react-native';

/**Local Import */
import { RegisterRoleBuilder } from '../../builder/register.builder';
import useSetRoleViewModel from '../../viewmodel/useSetRolesViewModel';

/**Components */
import Button from '@comp/button';
import ImageBox from '@comp/image-box';
import { ContentLayout } from '@layout';
import { DropdownForm } from '@formFields';
import IntroBanner from '@comp/intro-banner';
import { colors, IconProps } from '@theme';
import WalletIcon from '@svgs/wallet.svg';

/**Styles */
import { SetRolesStyles as styles } from './styles';

/** Main Export */
const SetRolesScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY, roleControl, onSubmit } =
        useSetRoleViewModel();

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
                            <ImageBox
                                {...{
                                    source: require('@images/role.png'),
                                    resizeMode: 'contain',
                                }}
                            />
                        </View>
                        <View style={styles.np_text_box}>
                            <Text
                                style={[
                                    styles.np_role_header_text,
                                    styles.np_text,
                                ]}
                                numberOfLines={1}
                                adjustsFontSizeToFit
                                minimumFontScale={0.75}
                            >
                                Select Your Role to Get Started
                            </Text>
                            <Text
                                style={[
                                    styles.np_sub_header_text,
                                    styles.np_text,
                                ]}
                            >
                                This helps us personalize your experience
                                {'\n'} and show you the right options.
                            </Text>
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
