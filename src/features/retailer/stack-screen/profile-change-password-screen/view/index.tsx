import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ContentLayout } from '@layout';
import Button from '@comp/button';
import { InputForm } from '@formFields';
import IntroBanner from '@comp/intro-banner';
import SectionHeader from '@comp/section-header';
import PasswordIcon from '@svgs/password.svg';
import { colors, IconProps } from '@theme';
import { ProfileChangePasswordBuilder } from '../builder/profileChangePassword.builder';
import useProfileChangePasswordViewModel from '../viewmodel/useProfileChangePasswordViewModel';
import { ProfileChangePasswordScreenStyles as styles } from './styles';

const ProfileChangePasswordScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
    const {
        scrollY,
        onScroll,
        scrollRef,
        control,
        handleSubmit,
        onSubmit,
        isPending,
    } = useProfileChangePasswordViewModel();

    return (
        <>
            <ContentLayout
                screenName="Change Password"
                onScroll={onScroll}
                scrollY={scrollY}
                scrollRef={scrollRef}
                contentStyle={styles.np_container}
                isScreenBack
            >
                <IntroBanner
                    title="Keep your account secure"
                    description="Use a strong password that you do not reuse elsewhere."
                    icon={
                        <PasswordIcon
                            {...IconProps(20)}
                            fill={colors.np_white}
                        />
                    }
                />
                <SectionHeader
                    title="Update Password"
                    subtitle="Enter your current password and choose a new one"
                    style={styles.np_section_heading}
                />
                <View style={styles.np_form_card}>
                    <View>
                        {ProfileChangePasswordBuilder(control).map((item) => (
                            <InputForm key={item.name} {...item} />
                        ))}
                    </View>
                </View>
            </ContentLayout>
            <View
                style={[
                    styles.np_footer,
                    { paddingBottom: Math.max(insets.bottom, 15) },
                ]}
            >
                <Button
                    title="Change Password"
                    onPress={handleSubmit(onSubmit)}
                    loading={isPending}
                    disabled={isPending}
                    topMargin={0}
                />
            </View>
        </>
    );
};

export default ProfileChangePasswordScreen;
