/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useVerifyViewModel from '../../viewmodel/useVerifyViewModel';
import { VerifyScreenstyles as styles } from './styles';
import { VerificationFieldsBuilder } from '../../RegisterBuilder';

/**Components */
import ContentLayout from '@layout/content-layout/ContentLayout';
import { InputForm } from '@formsField/index';
import Button from '@comp/button/Button';
import ActionModal from '@comp/action-modal/ActionModal';
import TermsAndConditions from '../../../../../components/modal-content/terms-and-conditions/TermsAndConditions';

/**Main Export */
const VerifyScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        verificationControl,
        clickVerifyBtn,
        FinalSubmit,
        isFieldLoading,
        setTermModel,
        termModel,
    } = useVerifyViewModel();

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
                contentStyle: styles.np_container,
                navBackType: 'VERIFY_FILED',
            }}
        >
            <View style={styles.np_container_wrapper}>
                <View style={styles.np_content_header}>
                    <Text style={styles.np_header_text}>
                        Verify Personal Information
                    </Text>
                    <Text style={styles.np_sub_header_text}>
                        Enter the verification details for your account to
                        continue.
                    </Text>
                </View>
                <View style={styles.np_form_wrapper}>
                    {VerificationFieldsBuilder(verificationControl).map(
                        (item, index) => {
                            if (item.type === 'text') {
                                return (
                                    <InputForm
                                        key={index}
                                        {...item}
                                        openVerifyModal={() =>
                                            clickVerifyBtn(item.name)
                                        }
                                        isLoading={isFieldLoading(item.name)}
                                    />
                                );
                            }
                            return null;
                        },
                    )}
                </View>
                <Button
                    {...{
                        title: 'Final Submit',
                        onPress: FinalSubmit,
                    }}
                />
            </View>
            <ActionModal
                {...{
                    isModalVisible: termModel,
                    setIsModalVisible: setTermModel,
                    header: 'Terms & Conditions',
                    onCloseModal: () => setTermModel(false),
                    isModalCenter: true,
                }}
            >
                <TermsAndConditions />
            </ActionModal>
        </ContentLayout>
    );
};

export default VerifyScreen;
