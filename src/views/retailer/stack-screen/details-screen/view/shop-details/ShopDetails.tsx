/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { DetailsScreenStyles as styles } from '../styles';

/**Local Imports */
import { colors, IconProps, ms } from '../../../../../../theme';
import { formatDate, formatText } from '../../../../../../utils';
import { ShopDetailsProps } from '@models/content-models/details/details.model';

/**Icon */
import EyeIcon from '@svgs/eye.svg';
import PhotoIcon from '@svgs/register/picture.svg';
import Spinner from '@comp/spinner/Spinner';
import { userInfo } from '../helper';
import ListHeader from '@comp/list-header/ListHeader';

const ShopDetails: React.FC<ShopDetailsProps> = ({
    WalletInfo,
    openModal,
    isPending,
    documentId,
}) => {
    const Data = WalletInfo?.businessDetails;

    return (
        <>
            <View style={{ alignSelf: 'flex-start' }}>
                <ListHeader
                    {...{
                        title: 'Shop Information:',
                    }}
                />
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
            <View style={{ marginTop: ms(20), marginBottom: ms(10) }}>
                <View style={{ alignSelf: 'flex-start' }}>
                    <ListHeader
                        {...{
                            title: 'Shop Documents:',
                        }}
                    />
                </View>
                <View style={[styles.np_document_review]}>
                    {WalletInfo?.documents?.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={styles.np_document_image_container}
                                activeOpacity={0.8}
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
