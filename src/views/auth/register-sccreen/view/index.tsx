/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import ContentLayout from '@layout/content-layout/ContentLayout';

/**Local Import */
import useRegistrationViewModel from '../viewmodel/useRegistrationViewModel';
import { RegisterScreenStyles as styles } from './styles';
import DropdownForm from '@formsField/dropdown-form/DropdownForm';
import { RegisterRoleBuilder } from '../RegisterBuilder';

/**Components */
import Button from '@comp/button/Button';

/**Mian Export */
const RegisterScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        control,
        onSubmit,
        header,
        subHeader,
        step,
    } = useRegistrationViewModel();
    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
                contentStyle: styles.np_container,
            }}
        >
            <View style={styles.np_container_wrapper}>
                <View style={styles.np_content_header}>
                    <Text style={styles.np_header_text}>{header}</Text>
                    <Text style={styles.np_sub_header_text}>{subHeader}</Text>
                </View>
                <View style={styles.np_form_wrapper}>
                    {step === 'SET_ROLE' ? (
                        RegisterRoleBuilder(control).map(
                            (item: any, index: number) => {
                                if (item.type === 'dropdown') {
                                    return (
                                        <DropdownForm key={index} {...item} />
                                    );
                                }
                            },
                        )
                    ) : (
                        <Text>This is verifay screen</Text>
                    )}
                </View>
                <Button
                    {...{
                        title: 'Submit',
                        onPress: onSubmit,
                    }}
                />
            </View>
        </ContentLayout>
    );
};

export default RegisterScreen;
