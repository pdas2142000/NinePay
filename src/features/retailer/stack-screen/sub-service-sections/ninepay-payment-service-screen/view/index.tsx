import React from 'react';
import EmployeeDetails from './EmployeeDetails';
import { Text, View } from 'react-native';
import Button from '@comp/button';
import { ContentLayout } from '@layout';
import NoticeCard from '@comp/notice-card';
import { IconProps } from '@theme';
import useNinepayPaymentServiceViewModel from '../viewmodel/useNinepayPaymentServiceViewModel';
import { NinepayPaymentServiceScreenStyles as styles } from './styles';

const NinepayPaymentServiceScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        displayName,
        serviceIcon,
        onContinue,
    } = useNinepayPaymentServiceViewModel();
    const ServiceIcon = serviceIcon.icon;

    return (
        <>
            <ContentLayout
                screenName="Payment Service"
                isScreenBack
                scrollY={scrollY}
                onScroll={onScroll}
                scrollRef={scrollRef}
                contentStyle={styles.np_container}
            >
                <NoticeCard
                    title={displayName}
                    description="Make a payment for your selected service."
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
                <EmployeeDetails />
            </ContentLayout>
            <View style={styles.np_footer}>
                <Button title="Continue" onPress={onContinue} topMargin={0} />
            </View>
        </>
    );
};

export default NinepayPaymentServiceScreen;
