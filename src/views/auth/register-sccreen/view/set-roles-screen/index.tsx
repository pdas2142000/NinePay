import { View, Text } from 'react-native';
import React from 'react';
import { SetRolesStyles as styles } from './styles';
import useSetRoleViewModel from '../../viewmodel/useSetRolesViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import ImageBox from '@comp/image-box/ImageBox';
import DropdownForm from '@formsField/dropdown-form/DropdownForm';
import { RegisterRoleBuilder } from '../../RegisterBuilder';
import Button from '@comp/button/Button';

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
                                    source: require('@images/role.jpg'),
                                    resizeMode: 'cover',
                                }}
                            />
                        </View>
                        <View style={styles.np_text_box}>
                            <Text
                                style={[styles.np_header_text, styles.np_text]}
                            >
                                Select your role to get started
                            </Text>
                            <Text
                                style={[
                                    styles.np_sub_header_text,
                                    styles.np_text,
                                ]}
                            >
                                This help us personalize your experience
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
