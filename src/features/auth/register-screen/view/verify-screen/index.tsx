/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Icons */
import ShieldIcon from '@assets/svgs/shield-check.svg';

/**Local Import */
import { VerificationFieldsBuilder } from '../../builder/register.builder';
import useVerifyViewModel from '../../viewmodel/useVerifyViewModel';
import useTermsAndConditionViewModel from '../../viewmodel/useTermsAndConditionViewModel';

/**Components */
import Button from '@comp/button/Button';
import { InputForm } from '@formsField/index';
import ActionModal from '@comp/action-modal/ActionModal';
import ContentLayout from '@layout/content-layout/ContentLayout';
import TermsAndConditions from '../../../../../components/modal-content/terms-and-conditions/TermsAndConditions';

/**Styles */
import { VerifyScreenstyles as styles } from './styles';
import { colors } from '../../../../../theme';
import InfoBanner from '@comp/info-banner/InfoBanner';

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
    const termsAndConditions = useTermsAndConditionViewModel();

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
                <InfoBanner
                    {...{
                        isDesignParttenOne: true,
                        title: 'Your data is safe and private. We never share it with anyone.',
                        bannerColor: colors.np_primary,
                        Icon: ShieldIcon,
                        iconSize: 25,
                    }}
                />
                <Button
                    {...{
                        title: 'Continue',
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
                <TermsAndConditions {...termsAndConditions} />
            </ActionModal>
        </ContentLayout>
    );
};

export default VerifyScreen;
