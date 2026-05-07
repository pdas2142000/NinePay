/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { FileUploadFormstyles as styles } from './styles';
import Formfields from '../../core/formFields.json';
import { colors, IconProps } from '../../../../theme';

/** Liabary*/
import { Controller } from 'react-hook-form';

/*Icons*/
import EyeIcon from '@svgs/eye.svg';
import UploadIcon from '@svgs/register/cloud.svg';
import PictureIcon from '@svgs/register/picture.svg';
import EditIcon from '@svgs/register/pencil.svg';
import TrashIcon from '@svgs/register/trash.svg';

/*Components*/
import StatusButton from '../../../status-button/StatusButton';

/*Types*/
interface FileUploadFormProps {
    name: string;
    parent?: string;
    control: any;
    label?: boolean;
    isDataUpload?: boolean;
}

/** Main export*/
export const FileUploadForm: React.FC<FileUploadFormProps> = ({
    name,
    parent,
    control,
    label,
    isDataUpload,
}) => {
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
                    <View style={styles.np_container}>
                        {/* lable */}
                        <View style={styles.np_lable_box}>
                            {label ? (
                                <Text style={styles.np_lable_text}>
                                    {FieldName?.label}
                                </Text>
                            ) : null}
                            <View style={styles.np_lable_icon_box}>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.np_preview_box}
                                >
                                    <EyeIcon
                                        {...IconProps(18)}
                                        fill={colors.np_secondary + 'B3'}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                        {/* input box */}
                        <View
                            style={[
                                styles.np_input_box,
                                {
                                    borderColor: error
                                        ? colors.np_error
                                        : colors.np_gray,
                                    borderStyle: error ? 'dashed' : 'solid',
                                    backgroundColor: error
                                        ? colors.np_error + '12'
                                        : colors.np_white,
                                },
                            ]}
                        >
                            <View style={styles.np_image_upload_wrapper}>
                                <View style={styles.np_image_box}>
                                    <UploadIcon
                                        {...IconProps(22)}
                                        fill={colors.np_primary}
                                    />
                                </View>
                                <View style={styles.np_image_info_box}>
                                    <Text style={styles.np_image_info_text}>
                                        Click to upload
                                    </Text>
                                    <Text style={styles.np_image_info_subtext}>
                                        Allowed [jpg,jpeg,png] less than 10MB
                                    </Text>
                                </View>
                            </View>
                            <View
                                style={[
                                    styles.np_lable_icon_box,
                                    styles.np_action_btn_wrapper,
                                ]}
                            >
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.np_preview_box}
                                >
                                    <EditIcon
                                        {...IconProps(15)}
                                        fill={colors.np_secondary + 'B3'}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={[
                                        styles.np_preview_box,
                                        {
                                            backgroundColor:
                                                colors.np_error + '12',
                                            borderColor: colors.np_error + '12',
                                        },
                                    ]}
                                >
                                    <TrashIcon
                                        {...IconProps(15)}
                                        fill={colors.np_error}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                        {error && (
                            <Text style={styles.np_error}>
                                {' '}
                                {error.message}{' '}
                            </Text>
                        )}
                        <StatusButton
                            {...{
                                onPress: () => {},
                                Color: isDataUpload
                                    ? colors.np_green + '12'
                                    : colors.np_orange + '12',
                                textColor: isDataUpload
                                    ? colors.np_green
                                    : colors.np_orange,
                                text: isDataUpload ? 'Uploaded' : 'Upload',
                            }}
                        />
                    </View>
                );
            }}
        />
    );
};
