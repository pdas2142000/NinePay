/**React Imports */
import {
    View,
    Text,
    TextInputProps,
    TextInput,
    TouchableOpacity,
    Image,
    ActivityIndicator,
} from 'react-native';

import React, { useState } from 'react';

/*Local Import*/
import { InputFormStyles as styles } from './styles';
import Formfields from '../../core/formFields.json';
import { colors, IconProps, isTab, ms } from '../../../../theme';

/**Liabary */
import { Controller } from 'react-hook-form';

/*Icons*/
import EyeIcon from '@svgs/eye.svg';
import EyeSlashIcon from '@svgs/eye_slash.svg';

import { useAuthScreen } from '../../../../store/auth/auth.selector';
import VerifyCheckIcon from '@svgs/verify_check.svg';
import Spinner from '@comp/spinner/Spinner';

/*Types*/
interface CustomInputProps {
    name: string;
    control: any;
    parent?: string;
    type?: string;
    label?: boolean;
    keyboardType?: TextInputProps['keyboardType'];
    isPasswordShow?: boolean;
    Icon?: any;
    isDisabled?: boolean;
    size?: number;
    isImage?: boolean;
    isLoading?: boolean;
    length?: number;
    mode?: string;
    required?: boolean;
    isVeifyBtnShow?: boolean;
    openVerifyModal?: () => void;
}

/*Main export*/
export const InputForm: React.FC<CustomInputProps> = ({
    name,
    control,
    parent,
    type,
    label,
    keyboardType,
    isPasswordShow,
    Icon,
    size,
    isDisabled,
    isImage,
    isLoading,
    length,
    mode,
    required = false,
    isVeifyBtnShow,
    openVerifyModal,
}) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(isPasswordShow);
    const [isFocused, setIsFocused] = useState(false);
    const { formData } = useAuthScreen();

    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

    const isVerified = Boolean(formData?.[name as keyof typeof formData]);

    return (
        <Controller
            name={name}
            control={control}
            render={({
                field: { onChange, onBlur, value },
                fieldState: { error },
            }) => {
                return (
                    <View style={[styles.np_input_wrap]}>
                        {label ? (
                            <Text style={styles.np_form_label}>
                                {FieldName?.label}
                                {required && <Text style={styles.np_required_star}>*</Text>}
                                {`${name === 'transaction_id' &&
                                        mode === 'CHEQUE' ? '/ cheque number' : ''
                                    }`}
                                <Text />
                                <Text style={{ color: colors.np_gray }}>
                                    {FieldName?.optional}
                                </Text>
                            </Text>
                        ) : null}
                        <View
                            style={[
                                styles.np_wrapper,
                                type === 'textarea' ? styles.np_textarea : null,
                                {
                                    borderColor: error
                                        ? colors.np_error
                                        : colors.np_primary + '0D',
                                    borderStyle: error ? 'dashed' : 'solid',
                                    backgroundColor: error
                                        ? colors.np_error + '12'
                                        : isDisabled || isVerified
                                            ? colors.np_black + '12'
                                            : colors.np_primary + '08',
                                },
                            ]}
                        >
                            {isImage && (
                                <View style={styles.np_image_box}>
                                    <Image
                                        source={
                                            name === 'pan_number'
                                                ? require('@images/pan.png')
                                                : require('@images/aadhaar.png')
                                        }
                                        style={styles.np_image}
                                    />
                                </View>
                            )}
                            {Icon && (
                                <View style={styles.np_icon_box}>
                                    <Icon
                                        {...IconProps(ms(size || 15))}
                                        fill={colors.np_text + 'CC'}
                                    />
                                </View>
                            )}

                            <TextInput
                                style={[
                                    styles.np_input_field,
                                    type === 'textarea'
                                        ? styles.np_textarea
                                        : null,
                                ]}
                                placeholder={FieldName?.placeholder || ''}
                                value={value || ''}
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => {
                                    setIsFocused(false);
                                    onBlur();
                                }}
                                onChangeText={(text) => {
                                    if (name === 'pincode') {
                                        const formattedText = text.replace(
                                            /[^0-9]/g,
                                            '',
                                        );
                                        onChange(formattedText);
                                        return;
                                    }
                                    if (
                                        name === 'pan_number' ||
                                        name === 'ifsc_code'
                                    ) {
                                        const formattedText =
                                            text.toUpperCase();
                                        onChange(formattedText);
                                        return;
                                    }
                                    onChange(text);
                                }}
                                placeholderTextColor={colors.np_text + '80'}
                                autoCapitalize={
                                    name === 'pan_number'
                                        ? 'characters'
                                        : 'none'
                                }
                                multiline={type === 'textarea' ? true : false}
                                keyboardType={keyboardType}
                                cursorColor={colors.np_black}
                                secureTextEntry={
                                    type === 'password' && !isPasswordVisible
                                }
                                editable={!isDisabled && !isVerified}
                                maxLength={length || undefined}
                            />
                            {type === 'password' && (
                                <TouchableOpacity
                                    style={{ marginRight: ms(10) }}
                                    onPress={() =>
                                        setIsPasswordVisible(!isPasswordVisible)
                                    }
                                >
                                    {isPasswordVisible ? (
                                        <EyeIcon
                                            {...IconProps(isTab ? 18 : 20)}
                                            fill={colors.np_gray + '47'}
                                        />
                                    ) : (
                                        <EyeSlashIcon
                                            {...IconProps(isTab ? 18 : 20)}
                                            fill={colors.np_gray + '75'}
                                        />
                                    )}
                                </TouchableOpacity>
                            )}
                            {(name === 'district' || name === 'state') &&
                                isLoading && (
                                    <View
                                        style={[
                                            styles.np_icon_box,
                                            { marginRight: ms(5) },
                                        ]}
                                    >
                                        <ActivityIndicator
                                            size={ms(15)}
                                            color={colors.np_primary}
                                        />
                                    </View>
                                )}
                            {isVeifyBtnShow &&
                                (!isVerified ? (
                                    <TouchableOpacity
                                        style={styles.np_verify_btn}
                                        onPress={openVerifyModal}
                                        disabled={!isFocused}
                                        activeOpacity={0.7}
                                    >
                                        {isLoading ? (
                                            <Spinner
                                                {...{
                                                    size: 15,
                                                }}
                                            />
                                        ) : (
                                            <Text
                                                style={[
                                                    styles.np_verify_btn_text,
                                                    isFocused && {
                                                        color: colors.np_primary,
                                                    },
                                                ]}
                                            >
                                                Verify
                                            </Text>
                                        )}
                                    </TouchableOpacity>
                                ) : (
                                    <View style={styles.np_verify_btn}>
                                        <VerifyCheckIcon
                                            {...IconProps(20)}
                                            fill={colors.np_green}
                                        />
                                    </View>
                                ))}
                        </View>
                        {error && (
                            <Text style={styles.np_error}>
                                {' '}
                                {error.message}{' '}
                            </Text>
                        )}
                    </View>
                );
            }}
        />
    );
};