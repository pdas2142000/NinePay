/**React Imports */
import { View, Text, Pressable } from 'react-native';
import React, { useState } from 'react';

/**Library */
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

/**Local Import */
import Formfields from '@core/forms/formFields.json';
import DropdownContent from './DropdownContent';

/**Components */
import ActionModal from '@comp/action-modal';
import SelectionList from '@comp/selection-list';
import NotFound from '@comp/not-found';
import DataStateWrapper from '@comp/view-state';

/**Icons */
import DownIcon from '@svgs/down.svg';

/**Styles */
import { DropdownFormStyles as styles } from './styles';
import { colors, IconProps, ms } from '@theme';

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
    flag?: string;
    flagedData?: any;
    required?: boolean;
    fieldLabel?: string;
    placeholderText?: string;
    setSearch?: (text: string) => void;
}

/*Main export*/
const DropdownForm = <T extends FieldValues>({
    name,
    control,
    parent,
    label,
    options,
    Icon,
    flag,
    flagedData,
    required = false,
    fieldLabel,
    placeholderText,
}: DropdownFormProps<T>) => {
    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];
    const [ShowRoleModal, setShowRoleModal] = useState<boolean>(false);

    const onModalClose = () => setShowRoleModal(false);
    const openRoleModal = () => setShowRoleModal(true);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                const selectedValue = options.find((item) => item.id === value);
                const selectedBank = flagedData?.find(
                    (item: any) => item.companyBankAccountId === value,
                );
                return (
                    <>
                        <View style={styles.np_dropdown_form}>
                            {label ? (
                                <Text style={styles.np_form_label}>
                                    {fieldLabel ?? FieldName?.label}
                                    {required && (
                                        <Text style={styles.np_required_star}>
                                            *
                                        </Text>
                                    )}
                                </Text>
                            ) : null}
                            <Pressable
                                style={[
                                    styles.np_wrapper,
                                    {
                                        borderColor: error
                                            ? colors.np_error
                                            : colors.np_primary + '0D',
                                        borderStyle: error ? 'dashed' : 'solid',
                                        backgroundColor: error
                                            ? colors.np_error + '12'
                                            : colors.np_primary + '08',
                                    },
                                ]}
                                onPress={openRoleModal}
                            >
                                <View style={styles.np_dropdown_content}>
                                    {Icon && (
                                        <View style={{ paddingRight: ms(11) }}>
                                            <Icon
                                                {...IconProps(ms(15))}
                                                fill={colors.np_text + 'CC'}
                                            />
                                        </View>
                                    )}
                                    <View style={styles.np_text_box}>
                                        {flag === 'show_info' ? (
                                            selectedBank ? (
                                                <Text
                                                    style={styles.np_text}
                                                    numberOfLines={1}
                                                    ellipsizeMode="tail"
                                                >
                                                    {selectedBank.bankName}
                                                </Text>
                                            ) : (
                                                <Text
                                                    numberOfLines={1}
                                                    ellipsizeMode="tail"
                                                    style={[
                                                        styles.np_text,
                                                        {
                                                            color:
                                                                colors.np_text +
                                                                '80',
                                                        },
                                                    ]}
                                                >
                                                    {placeholderText ||
                                                        FieldName?.placeholder ||
                                                        'Select Bank'}
                                                </Text>
                                            )
                                        ) : selectedValue ? (
                                            <Text
                                                style={styles.np_text}
                                                numberOfLines={1}
                                                ellipsizeMode="tail"
                                            >
                                                {selectedValue.value}
                                            </Text>
                                        ) : (
                                            <Text
                                                numberOfLines={1}
                                                ellipsizeMode="tail"
                                                style={[
                                                    styles.np_text,
                                                    {
                                                        color:
                                                            colors.np_text +
                                                            '80',
                                                    },
                                                ]}
                                            >
                                                {placeholderText ||
                                                    FieldName?.placeholder ||
                                                    'Select'}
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
                                header: fieldLabel ?? FieldName?.label,
                                onCloseModal: onModalClose,
                                isModalCenter:
                                    flag === 'show_info' ? false : true,
                            }}
                        >
                            {flag === 'show_info' ? (
                                <View style={styles.np_list_box}>
                                    <DataStateWrapper
                                        isEmpty={flagedData?.length === 0}
                                        emptyComponent={
                                            <NotFound
                                                {...{
                                                    title: 'No banks are available at the moment',
                                                }}
                                            />
                                        }
                                    >
                                        <View style={styles.np_list_item_box}>
                                            {flagedData?.map(
                                                (item: any, index: number) => {
                                                    return (
                                                        <SelectionList
                                                            key={index}
                                                            {...{
                                                                imageUrl:
                                                                    item?.bankLogoUrl,
                                                                title: item?.bankName,
                                                                subTitle:
                                                                    item?.accountNumber,
                                                                isSelected:
                                                                    value ===
                                                                    item.companyBankAccountId,
                                                                onPress: () => {
                                                                    onChange(
                                                                        item.companyBankAccountId,
                                                                    );
                                                                setTimeout(
                                                                    () =>
                                                                        setShowRoleModal(
                                                                            false,
                                                                        ),
                                                                    300,
                                                                );
                                                                },
                                                            }}
                                                        />
                                                    );
                                                },
                                            )}
                                        </View>
                                    </DataStateWrapper>
                                </View>
                            ) : (
                                <DropdownContent
                                    {...{
                                        onChange,
                                        setShowRoleModal,
                                        selectItem: selectedValue,
                                        options,
                                    }}
                                />
                            )}
                        </ActionModal>
                    </>
                );
            }}
        />
    );
};

export default DropdownForm;
