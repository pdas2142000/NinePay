import React from 'react';
import { Text, View } from 'react-native';
import { ContentLayout } from '@layout';
import Button from '@comp/button';
import SectionHeader from '@comp/section-header';
import NoticeCard from '@comp/notice-card';
import DynamicTextInput from '../../../../../../components/dynamic-fields/text-input';
import { AmountInputForm } from '@formFields';
import { IconProps } from '@theme';
import useRechargeFinalFormViewModel from '../viewmodel/useRechargeFinalFormViewModel';
import { RechargeFinalFormStyles as styles } from './styles';

const RechargeFinalFormScreen: React.FC = () => {
    const {
        control,
        serviceIcon,
        displayName,
        customerLabel,
        isMobile,
        scrollY,
        onScroll,
        scrollRef,
        onRecharge,
        isPending,
    } = useRechargeFinalFormViewModel();
    const ServiceIcon = serviceIcon.icon;

    return (
        <ContentLayout
            screenName={displayName}
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
        >
            <View style={styles.np_content}>
                <NoticeCard
                    title={displayName}
                    description="Enter customer details to prepare a recharge."
                    icon={
                        ServiceIcon ? (
                            <ServiceIcon
                                {...IconProps(serviceIcon.iconSize ?? 24)}
                                {...(serviceIcon.iconColor
                                    ? { fill: serviceIcon.iconColor }
                                    : {})}
                            />
                        ) : (
                            <Text>{serviceIcon.iconText}</Text>
                        )
                    }
                />
                <SectionHeader
                    title="Recharge Details"
                    subtitle="Check the customer number before continuing"
                    style={styles.np_heading}
                />
                <View style={styles.np_fields}>
                    <DynamicTextInput
                        name="customerNumber"
                        control={control}
                        label={customerLabel}
                        required
                        keyboardType={isMobile ? 'phone-pad' : 'default'}
                        numericOnly={isMobile}
                        maxLength={isMobile ? 10 : 30}
                        rules={{
                            validate: (value) => {
                                if (!value.trim())
                                    return `Enter ${customerLabel.toLowerCase()}`;
                                if (isMobile && !/^[6-9]\d{9}$/.test(value)) {
                                    return 'Enter a valid 10-digit mobile number';
                                }
                                return true;
                            },
                        }}
                    />
                    <SectionHeader title="Recharge Amount" />
                    <AmountInputForm
                        name="amount"
                        control={control}
                        rules={{
                            required: 'Enter recharge amount',
                            validate: (value) =>
                                (/^\d+$/.test(value) && Number(value) > 0) ||
                                'Enter a valid amount greater than zero',
                        }}
                    />
                </View>
            </View>
            <Button
                title="Recharge Now"
                onPress={onRecharge}
                loading={isPending}
                disabled={isPending}
            />
        </ContentLayout>
    );
};

export default RechargeFinalFormScreen;
