/**React Imports */
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

/**Icons */
import EyeIcon from '@svgs/eye.svg';
import PhotoIcon from '@svgs/help-center/photo.svg';

/**Local Import */
import { userInfo } from '../helper';
import { formatDate, formatText } from '@utils';
import { ShopDetailsProps } from '../../model/details.model';

/**Components */
import Spinner from '@comp/spinner';
import SectionHeader from '@comp/section-header';

/**Styles */
import { colors, IconProps, ms } from '@theme';
import { DetailsScreenStyles as styles } from '../styles';

/** Main Export */
const ShopDetails: React.FC<ShopDetailsProps> = ({
    WalletInfo,
    openModal,
    isPending,
    documentId,
}) => {
    const Data = WalletInfo?.businessDetails;

    return (
        <>
            <SectionHeader
                title="Shop Information"
                subtitle="Your registered business details"
                style={styles.np_section_heading}
            />
            <View style={styles.np_document_review}>
                <View style={styles.np_document_view}>
                    {WalletInfo &&
                        userInfo(WalletInfo as any, 'shop')?.map(
                            (item, index) => {
                                const Icon = item.icon;
                                return (
                                    <View
                                        key={index}
                                        style={styles.np_info_box}
                                    >
                                        <View style={styles.np_icon_box}>
                                            <Icon
                                                {...IconProps(14)}
                                                fill={
                                                    colors.np_secondary + 'B3'
                                                }
                                            />
                                        </View>
                                        <Text style={styles.np_info_text}>
                                            {item?.value}
                                        </Text>
                                    </View>
                                );
                            },
                        )}
                </View>
            </View>
            <View
                style={[
                    styles.np_document_review,
                    { marginTop: ms(15), gap: ms(10) },
                ]}
            >
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox
                        label={'City'}
                        value={formatText(Data?.city) ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'District'}
                        value={Data?.district ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'PIN Code'}
                        value={Data?.pincode ?? 'N/A'}
                    />
                </View>
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox label={'State'} value={Data?.state ?? 'N/A'} />
                    <UserInfoBox
                        label={'Business Type'}
                        value={formatText(Data?.businessType) ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'Date'}
                        value={
                            formatDate(Data?.createdAt, 'Do MMMM YYYY') ?? 'N/A'
                        }
                    />
                </View>
                <UserInfoBox
                    label={'Business Address'}
                    value={formatText(Data?.businessAddress) ?? 'N/A'}
                    multiline
                />
            </View>
            <View style={styles.np_documents_section}>
                <SectionHeader
                    title="Shop Documents"
                    subtitle="Tap a document to preview"
                    style={styles.np_section_heading}
                />
                <View style={[styles.np_document_review]}>
                    {WalletInfo?.documents?.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={styles.np_document_image_container}
                                activeOpacity={0.8}
                                accessibilityRole="button"
                                accessibilityLabel={`Preview ${formatText(
                                    item?.documentType,
                                )}`}
                                onPress={() =>
                                    item?.documentId &&
                                    openModal(item, item.documentId, 'shop')
                                }
                            >
                                <View style={styles.np_document_info_box}>
                                    <View style={styles.np_logo_box}>
                                        <PhotoIcon
                                            {...IconProps(25)}
                                            fill={colors.np_primary}
                                        />
                                    </View>
                                    <View>
                                        <Text style={[styles.np_info_text]}>
                                            {formatText(item?.documentType)}
                                        </Text>
                                        <Text style={styles.np_info_label}>
                                            Uploaded Document
                                        </Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.np_preview_box}
                                    onPress={() =>
                                        item?.documentId &&
                                        openModal(item, item.documentId, 'shop')
                                    }
                                >
                                    {isPending &&
                                        documentId === item?.documentId ? (
                                        <Spinner
                                            {...{
                                                size: 20,
                                            }}
                                        />
                                    ) : (
                                        <EyeIcon
                                            {...IconProps(18)}
                                            fill={colors.np_secondary + 'B3'}
                                        />
                                    )}
                                </TouchableOpacity>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
        </>
    );
};

export default ShopDetails;

const UserInfoBox: React.FC<{
    label: string;
    value: string;
    multiline?: boolean;
}> = ({ label, value, multiline = false }) => {
    return (
        <View style={styles.np_user_info_box}>
            <View style={styles.np_info_label_row}>
                <View style={styles.np_info_label_dot} />
                <Text style={styles.np_info_label}>{label}</Text>
            </View>
            <Text
                style={styles.np_info_text}
                numberOfLines={multiline ? undefined : 1}
                adjustsFontSizeToFit={!multiline}
                minimumFontScale={0.72}
            >
                {value}
            </Text>
        </View>
    );
};