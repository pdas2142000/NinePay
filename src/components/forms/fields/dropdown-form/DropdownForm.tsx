/**React Imports */
import { View, Text, Pressable } from 'react-native';
import React, { useState } from 'react';

/** Liabary*/
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

/*Local Import*/
import { DropdownFormStyles as styles } from './styles';
import { colors, IconProps, ms } from '../../../../theme';
import Formfields from '../../core/formFields.json';
import DropdownContent from '../../../modal-content/dropdown-content/DropdownContent';

/*Icons*/
import DownIcon from '@svgs/down.svg';

/**Components */
import ActionModal from '../../../common/action-modal/ActionModal';

interface DropdownItem {
    id: string;
    value: string;
}

interface DropdownFormProps<T extends FieldValues> {
    name: Path<T>;
    control: Control<T>;
    parent?: string;
    label?: boolean;
    options: DropdownItem[];
    Icon?: any;
}

/*Main export*/
const DropdownForm = <T extends FieldValues>({
    name,
    control,
    parent,
    label,
    options,
    Icon,
}: DropdownFormProps<T>) => {
    const [ShowRoleModal, setShowRoleModal] = useState<boolean>(false);

    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

    const onModalClose = () => setShowRoleModal(false);
    const openRoleModal = () => setShowRoleModal(true);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                const selectedValue = options.find((item) => item.id === value);
                console.log('object', selectedValue);
                return (
                    <>
                        <View style={styles.np_dropdown_form}>
                            {label ? (
                                <Text style={styles.np_form_label}>
                                    {FieldName.label}
                                </Text>
                            ) : null}
                            <Pressable
                                style={[
                                    styles.np_wrapper,
                                    {
                                        borderColor: error
                                            ? colors.np_error
                                            : colors.np_border,
                                        borderStyle: error ? 'dashed' : 'solid',
                                        backgroundColor: error
                                            ? colors.np_error + '12'
                                            : colors.np_background_secondary +
                                              '66',
                                    },
                                ]}
                                onPress={openRoleModal}
                            >
                                <View style={styles.np_dropdown_content}>
                                    {Icon && (
                                        <Icon
                                            {...IconProps(ms(15))}
                                            fill={colors.np_text + 'CC'}
                                        />
                                    )}
                                    <View style={styles.np_text_box}>
                                        {selectedValue?.value ? (
                                            <Text style={styles.np_text}>
                                                {selectedValue?.value}
                                            </Text>
                                        ) : (
                                            <Text
                                                style={[
                                                    styles.np_text,
                                                    {
                                                        color:
                                                            colors.np_text +
                                                            '80',
                                                    },
                                                ]}
                                            >
                                                {FieldName?.placeholder ||
                                                    'select role'}
                                            </Text>
                                        )}
                                    </View>
                                    <View>
                                        <DownIcon
                                            {...IconProps(ms(20))}
                                            fill={colors.np_text}
                                        />
                                    </View>
                                </View>
                            </Pressable>
                            {error && (
                                <Text style={styles.np_error}>
                                    {' '}
                                    {error.message}{' '}
                                </Text>
                            )}
                        </View>
                        <ActionModal
                            {...{
                                isModalVisible: ShowRoleModal,
                                setIsModalVisible: setShowRoleModal,
                                header: FieldName.label,
                                onCloseModal: onModalClose,
                                isModalCenter: false,
                            }}
                        >
                            <DropdownContent
                                {...{
                                    onChange,
                                    setShowRoleModal,
                                    selectItem: selectedValue,
                                    options,
                                }}
                            />
                        </ActionModal>
                    </>
                );
            }}
        />
    );
};

export default DropdownForm;
