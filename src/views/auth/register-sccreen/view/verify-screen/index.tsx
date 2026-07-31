/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Icons */
import ShieldIcon from '@assets/svgs/shield-check.svg';

/**Local Import */
import { VerificationFieldsBuilder } from '../../RegisterBuilder';
import useVerifyViewModel from '../../viewmodel/useVerifyViewModel';

/**Components */
import Button from '@comp/button/Button';
import { InputForm } from '@formsField/index';
import ActionModal from '@comp/action-modal/ActionModal';
import ContentLayout from '@layout/content-layout/ContentLayout';
import TermsAndConditions from '../../../../../components/modal-content/terms-and-conditions/TermsAndConditions';

/**Styles */
import { VerifyScreenstyles as styles } from './styles';
import { colors, IconProps } from '../../../../../theme';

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
                        This helps us keep your account safe and secure.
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
                        title: 'Continue',
                        onPress: FinalSubmit,
                    }}
                />
                <View style={styles.np_security_badge_wrapper}>
                    <ShieldIcon
                        {...IconProps(18)}
                        fill={colors.np_primary}
                    />
                    <Text style={styles.np_security_badge_text}>
                        Your information is encrypted and securely stored. We never share your data with third parties.
                    </Text>
                </View>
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