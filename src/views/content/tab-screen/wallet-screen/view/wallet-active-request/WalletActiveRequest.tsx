/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { WalletActiveRequestStyles as styles } from './styles';
import { navigate } from '../../../../../../navigation/navigationService';
import { WalletActiveRequestProps } from '../../../../../../models/content-models/home-model/home.model';
import AnimatedLottie from '@comp/animated-lottie/AnimatedLottie';
import Button from '@comp/button/Button';

/**Components */

const STATUS_CONFIG = {
    PENDING: {
        title: 'Activate Your Wallet',
        description:
            'Your wallet is not active yet. Complete the wallet activation process to access wallet features and services.',
        animation: require('../../../../../assets/animation/active-wallet.json'),
    },

    DETAILS_SUBMITTED: {
        title: 'Upload your Documents',
        description:
            'Please upload your business documents to verify your account and unlock all wallet features.',
        animation: require('../../../../../assets/animation/upload-document.json'),
    },

    UNDER_REVIEW: {
        title: 'Verification in Progress',
        description:
            'We’re reviewing your submitted information. Once approved, your wallet will become available automatically.',
        animation: require('../../../../../assets/animation/under-review.json'),
    },
};

const WalletActiveRequest: React.FC<WalletActiveRequestProps> = ({
    status,
}) => {
    if (!status || status === 'APPROVED') {
        return null;
    }

    const { animation, description, title } = STATUS_CONFIG[status];

    return (
        <View style={styles.np_container}>
            <View style={styles.np_animation_box}>
                <AnimatedLottie source={animation} />
            </View>
            <View style={styles.np_description_box}>
                <Text style={styles.np_title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
            </View>
            {(status === 'PENDING' || status === 'DETAILS_SUBMITTED') && (
                <Button
                    title={
                        status === 'DETAILS_SUBMITTED'
                            ? 'Upload Your Documents'
                            : 'Activate Your Wallet'
                    }
                    onPress={() => {
                        navigate('SetupYourWalletScreen');
                    }}
                    loading={false}
                    disabled={false}
                />
            )}
        </View>
    );
};

export default WalletActiveRequest;
