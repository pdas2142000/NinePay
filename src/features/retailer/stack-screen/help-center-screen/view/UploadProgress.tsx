/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Styles */
import { HelpCenterStyles as styles } from './styles';

type UploadProgressProps = {
    progress?: number;
};

const UploadProgress: React.FC<UploadProgressProps> = ({ progress = 0 }) => {
    if (progress <= 0 || progress >= 100) {
        return null;
    }

    return (
        <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
                <View
                    style={[
                        styles.progressFill,
                        {
                            width: `${progress}%`,
                        },
                    ]}
                />
            </View>

            <Text style={styles.progressText}>
                {' '}
                {progress === 100 ? 'Completed' : `${progress}%`}
            </Text>
        </View>
    );
};

export default UploadProgress;
