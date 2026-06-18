/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HelpCenterStyles as styles } from './styles';
import UploadsFileds from './UploadsFileds';

/**Components */
import { HelpCenterAttachementBuilder } from '../../../../components/forms/core/form-builders/helpCenterBuilder';
import DocumentUpload from '../../../../components/forms/fields/document-upload/DocumentUpload';
import useAttachmentViewModal from '../../../../viewmodels/content-viewmodels/help-center/useAttachmentViewModal';
import Button from '@comp/button/Button';
import ActionModal from '@comp/action-modal/ActionModal';
import ActionInfo from '@comp/action-info/ActionInfo';

interface AttachmentFormProps {
    ticketId: string | null;
    ticketRef: string | null;
}

/** Main Export */
const AttachmentForm: React.FC<AttachmentFormProps> = ({
    ticketId,
    ticketRef,
}) => {
    const {
        control,
        watch,
        setValue,
        onNext,
        onSubmit,
        clearErrors,
        setShowModal,
        showModal,
        uploadedTypes,
        removeUploadedState,
        NotAttachmentAdded,
        uploadingField,
    } = useAttachmentViewModal(ticketId,ticketRef);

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
                    const isUploaded = uploadedTypes.includes(item.name);

                    if (item.type === 'file' || item.type === 'recoding') {
                        return (
                            <UploadsFileds
                                key={index}
                                {...{
                                    headerTitle: item?.header,
                                    headerSubText: item?.subHeader,
                                    onPress: () => onSubmit(item.name),
                                    buttonText: isUploaded
                                        ? 'Uploaded'
                                        : 'Upload',
                                    HeaderIcon,
                                    HeaderIconSize,
                                    showViewButton: !!fieldValue,
                                    fieldValue: selectedValue,
                                    onClear: () => {
                                        removeUploadedState(item.name);
                                        setValue(item.name, null);
                                        clearErrors(item.name);
                                    },
                                    showActionButtons: !!fieldValue,
                                    isBtnLoading: uploadingField === item.name,
                                    hideClearButton: isUploaded,
                                    isUploaded,
                                }}
                            >
                                <DocumentUpload
                                    {...item}
                                    clearWhenReupload={removeUploadedState}
                                />
                            </UploadsFileds>
                        );
                    }
                })}
            </View>
            <Button
                {...{
                    title: 'Next',
                    onPress: onNext,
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
                        onClick: NotAttachmentAdded,
                    }}
                />
            </ActionModal>
        </>
    );
};

export default AttachmentForm;
