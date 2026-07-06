import { View, Text } from 'react-native';
import React from 'react';
import { DetailsScreenStyles as styles } from '../styles';
import { WalletInfoResponse } from '@models/content-models/wallet/wallet.model';
import { userInfo } from '@screens/auth/register-sccreen/helper';
import { colors, IconProps, ms } from '../../../../../theme';
import { formatDate, formatText } from '../../../../../utils';

interface ShopDetailsProps {
    WalletInfo: WalletInfoResponse | undefined;
}

const ShopDetails: React.FC<ShopDetailsProps> = ({ WalletInfo }) => {
    const Data = WalletInfo?.businessDetails;
    return (
        <>
            <View style={styles.np_review_header_info}>
                <Text style={styles.np_review_header_title}>
                    Business Information
                </Text>
            </View>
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
                    <UserInfoBox label={'State'} value={Data?.state ?? 'N/A'} />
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
                />
            </View>
        </>
    );
};

export default ShopDetails;

const UserInfoBox: React.FC<{ label: string; value: string }> = ({
    label,
    value,
}) => {
    return (
        <View style={styles.np_user_info_box}>
            <Text style={styles.np_info_label}>{label}</Text>
            <Text style={[styles.np_info_text]}>{value}</Text>
        </View>
    );
};
