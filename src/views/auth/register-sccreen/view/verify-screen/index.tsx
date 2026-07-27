import { Text, View } from 'react-native';
import React from 'react';
import useVerifyViewModel from '../../viewmodel/useVerifyViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { VerifyScreenstyles as styles } from './styles';
import { VerificationFieldsBuilder } from '../../RegisterBuilder';
import { InputForm } from '@formsField/index';
import Button from '@comp/button/Button';
import ActionModal from '@comp/action-modal/ActionModal';
import TermsAndConditions from '../../../../../components/modal-content/terms-and-conditions/TermsAndConditions';

const VerifyScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        verificationControl,
        clickVerifyBtn,
        FinalSubmit,
        isFieldLoading,
        isNewUserPending,
        newUserId,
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
                    <Text style={styles.np_header_text}>Verify Account</Text>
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
                        loading: isNewUserPending,
                        disabled: isNewUserPending,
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
                <TermsAndConditions
                    {...{
                        userId: newUserId,
                    }}
                />
            </ActionModal>
        </ContentLayout>
    );
};

export default VerifyScreen;
