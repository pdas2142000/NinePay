/**React Imports */
import React from 'react';
import {
    KeyboardTypeOptions,
    Text,
    TextInput,
    View,
    type StyleProp,
    type ViewStyle,
} from 'react-native';

/**Libraries */
import {
    Control,
    Controller,
    FieldValues,
    Path,
    RegisterOptions,
} from 'react-hook-form';

/**Styles */
import { colors } from '@theme';
import { DynamicTextInputStyles as styles } from './styles';

interface DynamicTextInputProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    placeholder?: string;
    required?: boolean;
    keyboardType?: KeyboardTypeOptions;
    maxLength?: number;
    numericOnly?: boolean;
    containerStyle?: StyleProp<ViewStyle>;
    rules?: RegisterOptions<T, Path<T>>;
}

const DynamicTextInput = <T extends FieldValues>({
    name,
    control,
    label,
    placeholder,
    required = false,
    keyboardType = 'default',
    maxLength,
    numericOnly = false,
    containerStyle,
    rules,
}: DynamicTextInputProps<T>) => (
    <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { onBlur, onChange, value }, fieldState }) => (
            <View style={[styles.np_container, containerStyle]}>
                <Text style={styles.np_label}>
                    {label}
                    {required ? (
                        <Text style={styles.np_required}> *</Text>
                    ) : null}
                </Text>
                <View
                    style={[
                        styles.np_input_wrapper,
                        fieldState.error ? styles.np_input_error : null,
                    ]}
                >
                    <TextInput
                        value={String(value ?? '')}
                        onBlur={onBlur}
                        onChangeText={(text) =>
                            onChange(
                                numericOnly
                                    ? text.replace(/[^0-9]/g, '')
                                    : text,
                            )
                        }
                        placeholder={
                            placeholder ?? `Enter ${label.toLowerCase()}`
                        }
                        placeholderTextColor={colors.np_text + '80'}
                        keyboardType={keyboardType}
                        maxLength={maxLength}
                        cursorColor={colors.np_primary}
                        style={styles.np_input}
                    />
                </View>
                {fieldState.error?.message ? (
                    <Text style={styles.np_error}>
                        {fieldState.error.message}
                    </Text>
                ) : null}
            </View>
        )}
    />
);

export default DynamicTextInput;
