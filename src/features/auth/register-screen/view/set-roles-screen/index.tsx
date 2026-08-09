/** React Imports */
import React from 'react';
import { View, Text } from 'react-native';

/**Local Import */
import { RegisterRoleBuilder } from '../../builder/register.builder';
import useSetRoleViewModel from '../../viewmodel/useSetRolesViewModel';

/**Components */
import Button from '@comp/button/Button';
import ImageBox from '@comp/image-box/ImageBox';
import ContentLayout from '@layout/content-layout/ContentLayout';
import DropdownForm from '@formsField/dropdown-form/DropdownForm';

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
                <View style={styles.np_content_header}>
                    <Text style={styles.np_header_text}>Join NinePay</Text>
                    <Text style={styles.np_sub_header_text}>
                        Please select the role that best describes you to
                        continue with the registration process.
                    </Text>
                </View>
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
                                    resizeMode: 'cover',
                                }}
                            />
                        </View>
                        <View style={styles.np_text_box}>
                            <Text
                                style={[
                                    styles.np_role_header_text,
                                    styles.np_text,
                                ]}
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
                <Button
                    {...{
                        title: 'Next',
                        onPress: onSubmit,
                    }}
                />
            </View>
        </ContentLayout>
    );
};

export default SetRolesScreen;
