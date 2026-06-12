/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import UploadsFileds from './UploadsFileds';

/**Components */
import Button from '@comp/button/Button';
import { HelpCenterAttachementBuilder } from '../../../../components/forms/core/form-builders/helpCenterBuilder';
import DocumentUpload from '../../../../components/forms/fields/document-upload/DocumentUpload';
import useAttachmentViewModal from '../../../../viewmodels/content-viewmodels/help-center/useAttachmentViewModal';
import ActionModal from '@comp/action-modal/ActionModal';
import ActionInfo from '@comp/action-info/ActionInfo';

/** Main Export */
const AttachmentForm: React.FC = () => {
    const {
        control,
        watch,
        setValue,
        onNext,
        onSubmit,
        clearErrors,
        setShowModal,
        showModal,
    } = useAttachmentViewModal();

    return (
        <>
            <View style={[styles.np_form_container, styles.np_atachment_box]}>
                {HelpCenterAttachementBuilder(control).map((item, index) => {
                    const HeaderIcon = item?.headerIcon;
                    const HeaderIconSize = item?.headerIconSize;
                    const fieldValue = watch(item.name);
                    const selectedValue = {
                        fieldValue,
                        fieldName: item?.name,
                    };

                    if (item.type === 'file' || item.type === 'recoding') {
                        return (
                            <UploadsFileds
                                key={index}
                                {...{
                                    headerTitle: item?.header,
                                    headerSubText: item?.subHeader,
                                    onPress: onSubmit,
                                    buttonText: 'Upload',
                                    HeaderIcon,
                                    HeaderIconSize,
                                    showViewButton: !!fieldValue,
                                    fieldValue: selectedValue,
                                    onClear: () => {
                                        setValue(item.name, null);
                                        clearErrors(item.name);
                                    },
                                    showActionButtons: !!fieldValue,
                                }}
                            >
                                <DocumentUpload {...item} />
                            </UploadsFileds>
                        );
                    }
                })}
            </View>
            <Button
                {...{
                    title: 'Next',
                    onPress: () => setShowModal(true),
                    loading: false,
                    disabled: false,
                }}
            />

            <ActionModal
                {...{
                    isModalVisible: showModal,
                    setIsModalVisible: setShowModal,
                    header: 'Information',
                    onCloseModal: () => setShowModal(false),
                }}
            >
                <ActionInfo
                    {...{
                        btnText: 'Continue',
                        title: 'Continue without uploading attachments?',
                        description:
                            'Attachments are optional. You can submit your request now and upload supporting files later if needed.',
                        setIsCloseModal: () => setShowModal(false),
                        onClick: onNext,
                    }}
                />
            </ActionModal>
        </>
    );
};

export default AttachmentForm;
