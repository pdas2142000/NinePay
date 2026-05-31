/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/** Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import { ProfileDetailsBuilder } from '../../../../components/forms/core';
import useProfileDetailsViewModel from '../../../../viewmodels/auth-viewmodels/useProfileDetailsViewModel';
import { ProfileDetailsProps } from '../../../../models/auth-models/profileDetails.model';

/**Components */
import DropdownForm from '../../../../components/forms/fields/dropdown-form/DropdownForm';
import { InputForm } from '../../../../components/forms/fields';
import Button from '../../../../components/common/button/Button';

/** Main export*/
const ProfileDetailsForm: React.FC<ProfileDetailsProps> = ({
    nextStep,
    setStep,
}) => {
    /**
     * Profile Details ViewModel
     */
    const {
        control, // react hook form control
        isLoading, // location api loading state
        isPending, // submit api loading state
        handleSubmit, // react hook form submit handler
        onSubmit, // form submit function
        onNavigationScreen, // navigate to login screen
    } = useProfileDetailsViewModel({
        nextStep,
        setStep,
    });

    return (
        <View style={styles.np_form_content}>
            {ProfileDetailsBuilder(control).map((item: any, index: number) => {
                if (item.type === 'text') {
                    return (
                        <InputForm
                            key={index}
                            {...item}
                            isLoading={isLoading}
                        />
                    );
                } else if (item.type === 'dropdown') {
                    return <DropdownForm key={index} {...item} />;
                }
            })}

            <View style={styles.np_footer_wrapper}>
                <Button
                    {...{
                        title: 'Next',
                        onPress: handleSubmit(onSubmit),
                        loading: isPending,
                        disabled: isPending,
                    }}
                />
                <View
                    style={[
                        styles.np_footer_container,
                        styles.np_register_footer,
                    ]}
                >
                    <Text style={styles.np_text}>
                        All ready have an account?
                    </Text>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={onNavigationScreen}
                    >
                        <Text style={styles.np_link}>Login</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default ProfileDetailsForm;
