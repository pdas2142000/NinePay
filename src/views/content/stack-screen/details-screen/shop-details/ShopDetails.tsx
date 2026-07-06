import { View, Text } from 'react-native';
import React from 'react';
import { DetailsScreenStyles as styles } from '../styles';
// import { userInfo } from '@screens/auth/register-sccreen/helper';
// import { colors, IconProps } from 'src/theme';

const ShopDetails: React.FC = () => {
    return (
        <>
            <View style={styles.np_review_header_info}>
                <Text style={styles.np_review_header_title}>
                    Business Information
                </Text>
            </View>
            <View style={styles.np_document_review}>
                {/* <View style={styles.np_document_view}>
                    {userResponseData &&
                        userInfo(Data)?.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <View key={index} style={styles.np_info_box}>
                                    <View style={styles.np_icon_box}>
                                        <Icon
                                            {...IconProps(12)}
                                            fill={colors.np_secondary + 'B3'}
                                        />
                                    </View>
                                    <Text style={styles.np_info_text}>
                                        {item?.value}
                                    </Text>
                                </View>
                            );
                        })}
                </View> */}
            </View>
        </>
    );
};

export default ShopDetails;
