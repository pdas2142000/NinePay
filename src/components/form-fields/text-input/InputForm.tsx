/**React Imports */
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInputProps,
    TextInput,
    TouchableOpacity,
    Image,
    ActivityIndicator,
} from 'react-native';

/**Library */
import { Controller } from 'react-hook-form';

/**Local Import */
import Formfields from '@core/forms/formFields.json';

/**Components */
import Spinner from '@comp/spinner';

/**Icons */
import EyeIcon from '@svgs/eye.svg';
import EyeSlashIcon from '@svgs/eye-slash.svg';
import VerifyCheckIcon from '@svgs/verify-check.svg';
import PanImage from '@images/pan.svg';

/**Styles */
import { InputFormStyles as styles } from './styles';
import { colors, IconProps, isTab, ms } from '@theme';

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
    isVerified?: boolean;
    isEditableWhenVerified?: boolean;
    disabledBackgroundColor?: string;
    textAreaHeight?: number;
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
    isVerified = false,
    isEditableWhenVerified = false,
    disabledBackgroundColor,
    textAreaHeight,
    openVerifyModal,
}) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(isPasswordShow);

    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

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
                                {required && (
                                    <Text style={styles.np_required_star}>
                                        *
                                    </Text>
                                )}
                                {`${
                                    name === 'transaction_id' &&
                                    mode === 'CHEQUE'
                                        ? '/ cheque number'
                                        : ''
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
                                type === 'textarea' && textAreaHeight
                                    ? { height: ms(textAreaHeight) }
                                    : null,
                                {
                                    borderColor: error
                                        ? colors.np_error
                                        : colors.np_primary + '0D',
                                    borderStyle: error ? 'dashed' : 'solid',
                                    backgroundColor: error
                                        ? colors.np_error + '12'
                                        : isDisabled ||
                                          (isVerified &&
                                              !isEditableWhenVerified)
                                        ? disabledBackgroundColor ??
                                          colors.np_black + '12'
                                        : colors.np_primary + '08',
                                },
                            ]}
                        >
                            {isImage && (
                                <View style={styles.np_image_box}>
                                    {name === 'pan_number' ? (
                                        <PanImage {...IconProps(25)} />
                                    ) : (
                                        <Image
                                            source={require('@images/aadhaar.png')}
                                            style={styles.np_image}
                                        />
                                    )}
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
                                    type === 'textarea' && textAreaHeight
                                        ? { height: ms(textAreaHeight) }
                                        : null,
                                ]}
                                placeholder={FieldName?.placeholder || ''}
                                value={value || ''}
                                onBlur={onBlur}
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
                                        name === 'ifsc_code' ||
                                        name === 'gstin'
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
                                    name === 'pan_number' || name === 'gstin'
                                        ? 'characters'
                                        : 'none'
                                }
                                multiline={type === 'textarea' ? true : false}
                                keyboardType={keyboardType}
                                cursorColor={colors.np_black}
                                secureTextEntry={
                                    type === 'password' && !isPasswordVisible
                                }
                                editable={
                                    !isDisabled &&
                                    (!isVerified || isEditableWhenVerified)
                                }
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
                                        disabled={
                                            !value || isLoading || isDisabled
                                        }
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
                                                    !!value && {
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
