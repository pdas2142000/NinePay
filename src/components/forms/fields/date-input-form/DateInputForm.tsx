/**React Imports */
import { View, Text, Pressable } from 'react-native';
import React, { useState } from 'react';

/**Liabary */
import { Controller } from 'react-hook-form';
import { DateInputFormstyles as styles } from './styles';
import Formfields from '../../core/formFields.json';
import { colors, IconProps } from '../../../../theme';
import { formatDate, formatDateRange } from '../../../../utils/dateFormat';

/**Components */
import CustomDatePicker, {
    PickerType,
} from '@comp/custom-date-picker/CustomDatePicker';

interface DateInputFormProps {
    name: string;
    control: any;
    parent?: string;
    label?: boolean;
    Icon?: any;
    dateType?: PickerType;
    size?: any;
}

const DateInputForm: React.FC<DateInputFormProps> = ({
    name,
    control,
    parent,
    label,
    Icon,
    dateType,
    size,
}) => {
    const Fields: Record<string, any> = Formfields;
    const FieldName = parent ? Fields[parent][name] : Fields[name];

    const [showPicker, setShowPicker] = useState<boolean>(false);

    const ModalClose = () => {
        setShowPicker(false);
    };

    const openPicker = () => {
        setShowPicker(true);
    };

    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                return (
                    <View style={styles.np_date_input_form}>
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
                                        : colors.np_background_secondary + '66',
                                },
                            ]}
                            onPress={openPicker}
                        >
                            {Icon && (
                                <Icon
                                    {...IconProps(size)}
                                    fill={colors.np_text + 'CC'}
                                />
                            )}
                            <View style={styles.np_date_content}>
                                <Text
                                    style={[
                                        styles.np_text,
                                        {
                                            color:
                                                value?.date || value?.startDate
                                                    ? colors.np_text
                                                    : colors.np_text + '80',
                                        },
                                    ]}
                                >
                                    {value?.date
                                        ? formatDate(value.date)
                                        : value?.startDate
                                        ? formatDateRange(
                                              value.startDate,
                                              value.endDate,
                                          )
                                        : FieldName.placeholder}
                                </Text>
                            </View>
                        </Pressable>
                        {error && (
                            <Text style={styles.np_error}>
                                {' '}
                                {error.message}{' '}
                            </Text>
                        )}
                        <CustomDatePicker
                            {...{
                                visible: showPicker,
                                type: dateType,
                                value,
                                onChange,
                                onClose: ModalClose,
                                setVisible: setShowPicker,
                                headerText: FieldName.label,
                            }}
                        />
                    </View>
                );
            }}
        />
    );
};

export default DateInputForm;
