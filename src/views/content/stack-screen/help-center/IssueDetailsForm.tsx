import { View } from 'react-native';
import React from 'react';
import useIssueDetailsForm from '../../../../viewmodels/content-viewmodels/help-center/useIssueDetailsForm';
import { HelpCenterBuilder } from '../../../../components/forms/core/form-builders/helpCenterBuilder';
import { InputForm } from '../../../../components/forms/fields';
import DropdownForm from '../../../../components/forms/fields/dropdown-form/DropdownForm';
import Button from '../../../../components/common/button/Button';
import { HelpCenterStyles as styles } from './styles';

const IssueDetailsForm: React.FC = () => {
    const { control, handleSubmit, subCategoryOptions } = useIssueDetailsForm();
    return (
        <>
            <View style={styles.np_form_container}>
                {HelpCenterBuilder(control,subCategoryOptions).map((item, index) => {
                    if (item.type === 'textarea') {
                        return <InputForm key={index} {...item} />;
                    } else if (item.type === 'dropdown') {
                        return <DropdownForm key={index} {...item} />;
                    }
                })}
            </View>
            <Button
                {...{
                    title: 'Report Issue',
                    onPress: handleSubmit,
                    loading: false,
                    disabled: false,
                }}
            />
        </>
    );
};

export default IssueDetailsForm;
