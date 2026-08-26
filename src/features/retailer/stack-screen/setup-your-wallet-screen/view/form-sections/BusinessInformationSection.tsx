/** React Imports */
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import { BusinessAddressDetailsBuilder } from '../../builder/business-details.builder';
import { SetupYourWalletFormValue } from '../../model/setupYourWallet.model';

/** Components */
import { InputForm } from '@formFields';
import SectionHeader from '@comp/section-header';

/** Icons */
import InfoIcon from '@svgs/info.svg';

/** Styles */
import { colors, IconProps, ms } from '@theme';
import { SetupYourWalletStyles as styles } from '../styles';

interface BusinessInformationSectionProps {
    control: Control<SetupYourWalletFormValue>;
    isAddressLoading: boolean;
    currentAddress: string;
}

const BusinessInformationSection: React.FC<
    BusinessInformationSectionProps
> = ({ control, isAddressLoading, currentAddress }) => (
    <>
        <View style={styles.np_note_container}>
            <View style={styles.np_info_container}>
                <InfoIcon {...IconProps(13)} fill={colors.np_primary} />
                <Text
                    style={[
                        styles.np_toggle_text,
                        { marginTop: ms(-2), lineHeight: ms(17) },
                    ]}
                >
                    All fields marked with (
                    <Text style={{ color: colors.np_error }}>*</Text>) are
                    mandatory and must be completed.
                </Text>
            </View>
            <View style={styles.np_info_container}>
                <InfoIcon {...IconProps(13)} fill={colors.np_primary} />
                <Text
                    style={[
                        styles.np_toggle_text,
                        { marginTop: ms(-2), lineHeight: ms(17) },
                    ]}
                >
                    Please make sure the address below matches your shop's
                    current location.
                </Text>
            </View>
        </View>
        <View style={styles.np_toggle_container}>
            {isAddressLoading ? (
                <View style={styles.np_loading_address}>
                    <ActivityIndicator
                        size={ms(15)}
                        color={colors.np_orange}
                    />
                    <Text style={styles.np_toggle_text}>
                        Fetching location...
                    </Text>
                </View>
            ) : (
                <Text style={styles.np_toggle_text}>{currentAddress}</Text>
            )}
        </View>
        <SectionHeader
            title="Business Information"
            subtitle="Enter your registered business details to complete setup."
            style={styles.np_section_heading}
        />
        <View style={styles.np_input_container}>
            {BusinessAddressDetailsBuilder(control).map((item) => (
                <InputForm {...item} key={item.name} />
            ))}
        </View>
    </>
);

export default BusinessInformationSection;
