/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Local Imports */
import AddNewBankAccountForm from './AddNewBankAccountForm';
import useAddNewBankAccountViewModel from '../viewmodel/useAddNewBankAccountViewModel';

/** Components */
import Button from '@comp/button';
import { ContentLayout } from '@layout';
import ActionModal from '@comp/action-modal';

/** Styles */
import { AddNewBankAccountStyles as styles } from './styles';

/** Main Export */
const AddNewBankAccountScreen: React.FC = () => {

    const {
        control,
        scrollY,
        onScroll,
        scrollRef,
        onProceed,
        isPending,
        isVerifying,
        reviewDetails,
        onAddBankAccount,
        onReviewModalClose,
        onVerifyBankDetails,
        isReviewModalVisible,
        isBankDetailsVerified,
        setIsReviewModalVisible,
    } = useAddNewBankAccountViewModel();

    return (
        <>
            <ContentLayout
                screenName="Add Bank Account"
                isScreenBack
                scrollRef={scrollRef}
                scrollY={scrollY}
                onScroll={onScroll}
                contentStyle={styles.np_content}
            >
                <AddNewBankAccountForm
                    control={control}
                    onProceed={onProceed}
                    onVerify={onVerifyBankDetails}
                    isBankDetailsVerified={isBankDetailsVerified}
                    isVerifying={isVerifying}
                />
            </ContentLayout>

            <ActionModal
                isModalVisible={isReviewModalVisible}
                setIsModalVisible={setIsReviewModalVisible}
                header="Please Verify Your Bank Details"
                onCloseModal={onReviewModalClose}
            >
                <View style={styles.np_review_container}>
                    {reviewDetails.map((item) => (
                        <View style={styles.np_review_item} key={item.label}>
                            <Text style={styles.np_review_label}>
                                {item.label}
                            </Text>
                            <Text style={styles.np_review_value}>
                                {item.value}
                            </Text>
                        </View>
                    ))}
                    <Button
                        title="Add Bank Account"
                        onPress={onAddBankAccount}
                        loading={isPending}
                        disabled={isPending}
                    />
                </View>
            </ActionModal>
        </>
    );
};

export default AddNewBankAccountScreen;