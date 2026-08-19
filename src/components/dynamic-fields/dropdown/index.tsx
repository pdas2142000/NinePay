/**React Imports */
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

/**Libraries */
import {
    Control,
    Controller,
    FieldValues,
    Path,
    RegisterOptions,
} from 'react-hook-form';

/**Components */
import ActionModal from '@comp/action-modal';
import DropdownContent from '../../form-fields/dropdown/DropdownContent';

/**Icons */
import DownIcon from '@svgs/down.svg';

/**Styles */
import { colors, IconProps, ms } from '@theme';
import { DynamicDropdownStyles as styles } from './styles';

export interface DynamicDropdownOption {
    id: string;
    value: string;
}

interface DynamicDropdownProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    label: string;
    options: DynamicDropdownOption[];
    placeholder?: string;
    required?: boolean;
    rules?: RegisterOptions<T, Path<T>>;
}

const DynamicDropdown = <T extends FieldValues>({
    name,
    control,
    label,
    options,
    placeholder,
    required = false,
    rules,
}: DynamicDropdownProps<T>) => {
    const [isModalVisible, setIsModalVisible] = useState(false);

    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field: { onChange, value }, fieldState }) => {
                const selectedOption = options.find(
                    (option) => option.id === value,
                );

                return (
                    <>
                        <View style={styles.np_dropdown_form}>
                            <Text style={styles.np_form_label}>
                                {label}
                                {required ? (
                                    <Text style={styles.np_required_star}>
                                        {' '}
                                        *
                                    </Text>
                                ) : null}
                            </Text>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`Select ${label}`}
                                style={[
                                    styles.np_wrapper,
                                    {
                                        borderColor: fieldState.error
                                            ? colors.np_error
                                            : colors.np_primary + '0D',
                                        borderStyle: fieldState.error
                                            ? 'dashed'
                                            : 'solid',
                                        backgroundColor: fieldState.error
                                            ? colors.np_error + '12'
                                            : colors.np_primary + '08',
                                    },
                                ]}
                                onPress={() => setIsModalVisible(true)}
                            >
                                <View style={styles.np_dropdown_content}>
                                    <View style={styles.np_text_box}>
                                        <Text
                                            style={[
                                                styles.np_text,
                                                !selectedOption && {
                                                    color:
                                                        colors.np_text + '80',
                                                },
                                            ]}
                                        >
                                            {selectedOption?.value ??
                                                placeholder ??
                                                `Select ${label.toLowerCase()}`}
                                        </Text>
                                    </View>
                                    <DownIcon
                                        {...IconProps(ms(20))}
                                        fill={colors.np_text}
                                    />
                                </View>
                            </Pressable>
                            {fieldState.error?.message ? (
                                <Text style={styles.np_error}>
                                    {fieldState.error.message}
                                </Text>
                            ) : null}
                        </View>
                        <ActionModal
                            isModalVisible={isModalVisible}
                            setIsModalVisible={setIsModalVisible}
                            header={label}
                            onCloseModal={() => setIsModalVisible(false)}
                            isModalCenter
                        >
                            <DropdownContent
                                onChange={onChange}
                                setShowRoleModal={setIsModalVisible}
                                selectItem={selectedOption}
                                options={options}
                            />
                        </ActionModal>
                    </>
                );
            }}
        />
    );
};

export default DynamicDropdown;
