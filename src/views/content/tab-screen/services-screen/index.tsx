import {
    Alert,
    Image,
    NativeModules,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useState } from 'react';
import { ServicesScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
// import WorkInProgress from '../../../../components/common/work_in-progress/WorkInProgress';
import useScrollHandler from '../../../../hooks/useScrollHandler';

import {
    openCamera,
    openGallery,
} from '../../../../services/media/image.service';

const { ImageTimestamp } = NativeModules;

const ServicesScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const [imagePath, setImagePath] = useState<string>('');

    const handleCamera = async () => {
        try {
            const image = await openCamera();
            console.log('PATH =>', image.path);

            const stampedImagePath = await ImageTimestamp.addTimestamp(
                image.path,
            );

            setImagePath(stampedImagePath);
        } catch (error: any) {
            console.log('FULL ERROR =>', JSON.stringify(error, null, 2));

            console.log('MESSAGE =>', error?.message);

            console.log('CODE =>', error?.code);
        }
    };

    const handleGallery = async () => {
        try {
            const image = await openGallery();

            const stampedImagePath = await ImageTimestamp.addTimestamp(
                image.path,
            );

            setImagePath(stampedImagePath);
        } catch (error) {
            console.log(error);

            Alert.alert('Error', 'Failed to select image');
        }
    };

    return (
        <ContentLayout
            {...{
                screenName: 'Services',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
            }}
        >
            {/* <View style={styles.np_container}>
                <WorkInProgress />
            </View> */}
            <Text style={styles.title}>Timestamp Demo</Text>

            <TouchableOpacity style={styles.button} onPress={handleCamera}>
                <Text style={styles.buttonText}>Open Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleGallery}>
                <Text style={styles.buttonText}>Open Gallery</Text>
            </TouchableOpacity>

            {imagePath ? (
                <Image
                    source={{
                        uri: imagePath.startsWith('file://')
                            ? imagePath
                            : `file://${imagePath}`,
                    }}
                    style={styles.image}
                />
            ) : (
                <View style={styles.placeholder}>
                    <Text>No image selected</Text>
                </View>
            )}
        </ContentLayout>
    );
};

export default ServicesScreen;
