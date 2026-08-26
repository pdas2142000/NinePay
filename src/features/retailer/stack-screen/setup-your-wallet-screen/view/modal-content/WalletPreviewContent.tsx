/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Local Imports */
import { ReviewWalletItem } from '../../model/setupYourWallet.model';

/** Components */
import Button from '@comp/button';

/** Styles */
import { SetupYourWalletStyles as styles } from '../styles';

interface WalletPreviewContentProps {
    walletData?: ReviewWalletItem[];
    onSubmit: () => void;
    isPending: boolean;
}

const WalletPreviewContent: React.FC<WalletPreviewContentProps> = ({
    walletData,
    onSubmit,
    isPending,
}) => (
    <View style={styles.np_preview_container}>
        {walletData?.map((item) => (
            <View style={styles.np_preview_content} key={item.label}>
                <Text style={styles.np_preview_title}>{item.label}</Text>
                <Text style={styles.np_preview_text}>{item.value}</Text>
            </View>
        ))}
        <Button
            title="Submit"
            onPress={onSubmit}
            loading={isPending}
            disabled={isPending}
        />
    </View>
);

export default WalletPreviewContent;
