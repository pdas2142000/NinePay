/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import useIssueDetailsForm from '@viewmodels/content-viewmodels/help-center/useIssueDetailsForm';
import { HelpCenterStyles as styles } from './styles';
import { IssueDetailsFormProps } from '@models/content-models/help-center/helpCenter.model';
import { HelpCenterBuilder } from '../../../../../components/forms/core/form-builders/helpCenterBuilder';

/**Components */
import Button from '@comp/button/Button';
import { InputForm } from '../../../../../components/forms/fields';
import DropdownForm from '@formsField/dropdown-form/DropdownForm';

/** Main Export */
const IssueDetailsForm: React.FC<IssueDetailsFormProps> = ({
    setTicketId,
    issueFormRef,
    setIsAttachmentDisabled,
    singleTicketData,
}) => {
    const {
        control,
        handleSubmit,
        subCategoryOptions,
        createTicketPending,
        isSuccess,
        isDraftUpdate,
    } = useIssueDetailsForm({
        setTicketId,
        issueFormRef,
        setIsAttachmentDisabled,
        singleTicketData,
    });

    return (
        <>
            <View style={styles.np_form_container}>
                {HelpCenterBuilder(control, subCategoryOptions).map(
                    (item, index) => {
                        if (item.type === 'textarea') {
                            return <InputForm key={index} {...item} />;
                        } else if (item.type === 'dropdown') {
                            return <DropdownForm key={index} {...item} />;
                        }
                    },
                )}
            </View>
            <View style={styles.np_btn_box}>
                <View style={styles.np_btn_inner}>
                    <Button
                        title={
                            isSuccess
                                ? isDraftUpdate
                                    ? 'Updated'
                                    : 'Saved'
                                : isDraftUpdate
                                ? 'Update'
                                : 'Save'
                        }
                        onPress={handleSubmit}
                        loading={createTicketPending}
                        disabled={createTicketPending || isSuccess}
                        height={35}
                    />
                </View>
            </View>
        </>
    );
};

export default IssueDetailsForm;
