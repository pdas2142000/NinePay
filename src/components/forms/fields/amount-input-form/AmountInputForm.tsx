import { View, TextInput } from 'react-native';
import React from 'react';
import { AmountInputFormStyles as styles } from './styles';
// import Formfields from '../../core/formFields.json';
import { Controller } from 'react-hook-form';
import RupeeIcon from '@svgs/rupee.svg';
import { colors, IconProps } from '../../../../theme';

/*Types*/
interface AmountInputFormProps {
    name: string;
    control: any;
}

const AmountInputForm: React.FC<AmountInputFormProps> = ({ name, control }) => {
    const formatAmount = (amount: string) => {
        if (!amount) return '';

        return Number(amount).toLocaleString('en-IN');
    };

    return (
        <Controller
            control={control}
            name={name}
            render={({
                field: { onChange, onBlur, value },
                fieldState: { error },
            }) => {
                return (
                    <View
                        style={[styles.amountWrapper, error && styles.np_error]}
                    >
                        <RupeeIcon
                            {...IconProps(18)}
                            fill={
                                value ? colors.np_text : colors.np_text + '80'
                            }
                        />
                        <TextInput
                            keyboardType="number-pad"
                            value={value ? formatAmount(value) : ''}
                            placeholder="0"
                            placeholderTextColor={colors.np_text + '80'}
                            textAlign="left"
                            selectionColor={colors.np_primary}
                            scrollEnabled={false}
                            multiline={false}
                            maxLength={8}
                            style={[styles.input]}
                            onBlur={onBlur}
                            onChangeText={(text) => {
                                let numeric = text.replace(/[^\d]/g, '');
                                onChange(numeric);
                            }}
                        />
                    </View>
                );
            }}
        />
    );
};

export default AmountInputForm;
