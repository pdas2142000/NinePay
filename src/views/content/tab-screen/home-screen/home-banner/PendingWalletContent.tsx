/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeBannerStyles as styles } from './HomeBannerStyles';
import { colors, IconProps } from '../../../../../theme';
import { navigate } from '../../../../../navigation/navigationService';
import { PendingWalletContentProps } from '@models/content-models/home-model/home.model';

/**Components */
import AnimateView from '@comp/animate-view/AnimateView';

/**Icons */
import LanguageIcon from '@svgs/language.svg';
import NotificaltionIcon from '@svgs/bell.svg';
import WalletIcon from '@svgs/wallet.svg';
import UploadDocumentIcon from '@svgs/upload_document.svg';

/**Context */
import { useWallet } from '@context/wallet-context/WalletContext';

/**Main Export */
const PendingWalletContent: React.FC<PendingWalletContentProps> = ({
    shouldAnimate,
    WalletStatus,
}) => {
    const onNavigationScreen = () => {
        navigate('SetupYourWalletScreen');
    };

    const { walletDetails } = useWallet();

    return (
        <>
            <View style={styles.np_wallet_not_active}>
                <TouchableOpacity activeOpacity={0.8} style={styles.np_btn_box}>
                    <LanguageIcon {...IconProps(18)} fill={colors.np_white} />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        navigate('NotificationScreen');
                    }}
                    activeOpacity={0.8}
                    style={styles.np_btn_box}
                >
                    <NotificaltionIcon
                        {...IconProps(18)}
                        fill={colors.np_white}
                    />
                </TouchableOpacity>
            </View>
            {WalletStatus === 'PENDING' ||
            WalletStatus === 'DETAILS_SUBMITTED' ? (
                <View style={styles.np_wallet_create_info}>
                    <Text style={[styles.np_info_text, styles.np_center]}>
                        {walletDetails?.walletUserStatus === 'DETAILS_SUBMITTED'
                            ? 'Upload your documents to\nget your wallet ready'
                            : 'Create your wallet to\nget started.'}
                    </Text>
                    <AnimateView
                        delay={shouldAnimate ? 650 : 0}
                        duration={shouldAnimate ? 500 : 0}
                        translateY={shouldAnimate ? 30 : 0}
                        opacityValue={1}
                        initialScale={shouldAnimate ? 0.9 : 1}
                        style={styles.np_start_btn}
                    >
                        <TouchableOpacity
                            activeOpacity={0.6}
                            style={styles.np_btn}
                            onPress={onNavigationScreen}
                        >
                            <Text style={styles.np_btn_text}>
                                {walletDetails?.walletUserStatus ===
                                'DETAILS_SUBMITTED'
                                    ? 'Upload Documents'
                                    : 'Activate Wallet'}
                            </Text>
                            <View style={styles.np_btn_icon}>
                                {walletDetails?.walletUserStatus ===
                                'DETAILS_SUBMITTED' ? (
                                    <UploadDocumentIcon
                                        {...IconProps(16)}
                                        fill={colors.np_white}
                                    />
                                ) : (
                                    <WalletIcon
                                        {...IconProps(16)}
                                        fill={colors.np_white}
                                    />
                                )}
                            </View>
                        </TouchableOpacity>
                    </AnimateView>
                </View>
            ) : WalletStatus === 'UNDER_REVIEW' ? (
                <View style={styles.np_wallet_create_info}>
                    <Text style={[styles.np_info_text, styles.np_center]}>
                        Your wallet is under review.
                    </Text>
                    <Text style={[styles.np_info_text, styles.np_center]}>
                        We'll verify your details shortly and notify you once
                        it's ready to use.
                    </Text>
                </View>
            ) : (
                <View style={styles.np_wallet_create_info}>
                    <Text style={[styles.np_info_text, styles.np_center]}>
                        We couldn’t complete your request right now.
                    </Text>
                    <Text style={[styles.np_info_text, styles.np_center]}>
                        Please try again after some time. If the issue
                        continues, contact support for help.
                    </Text>
                </View>
            )}
        </>
    );
};

export default PendingWalletContent;

// : WalletStatus === 'DETAILS_SUBMITTED' ? (
//                 <View style={styles.np_wallet_create_info}>
//                     <Text style={[styles.np_info_text, styles.np_center]}>
//                         Documents Required
//                     </Text>
//                     <Text style={[styles.np_info_text, styles.np_center]}>
//                         Please submit your documents to complete verification
//                         and activate your wallet.
//                     </Text>
//                     <TouchableOpacity
//                         activeOpacity={0.6}
//                         style={styles.np_btn}
//                         onPress={onNavigationScreen}
//                     >
//                         <Text style={styles.np_btn_text}>Activate Wallet</Text>
//                         <View style={styles.np_btn_icon}>
//                             <WalletIcon
//                                 {...IconProps(16)}
//                                 fill={colors.np_white}
//                             />
//                         </View>
//                     </TouchableOpacity>
//                 </View>
//             )
