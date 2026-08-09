/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Local Import */
import ListData from './ListData';
import { ContactOptionType } from '../../../../../models/content-models/contact-us/contactUs.model';
import useContactUsViewModel from '../../../../../viewmodels/content-viewmodels/contact-us/useContactUsViewModel';

/**Components */
import ListItem from '@comp/list-item/ListItem';
import ContentLayout from '../../../../../components/layout/content-layout/ContentLayout';

/**Styles */
import { ContactUsScreenStyles as styles } from './styles';

/**Mian Export */
const ContactUsScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, contactOption, handdleClickAction } =
        useContactUsViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Contact Us',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
            }}
        >
            <View style={styles.np_content_wrapper}>
                <View style={styles.np_info_box}>
                    <Text style={styles.np_title}>We're Here to Help 👋</Text>
                    <Text style={styles.np_description}>
                        Have questions or need support? Choose an option below
                        to reach us.
                    </Text>
                </View>
                <View style={styles.np_list_box}>
                    {contactOption?.map(
                        (item: ContactOptionType, index: number) => {
                            return (
                                <ListItem
                                    key={index}
                                    {...{
                                        data: item,
                                        onPress: () =>
                                            handdleClickAction(item.action),
                                        isLeftBoxShow: true,
                                    }}
                                >
                                    <ListData
                                        {...{
                                            data: item,
                                        }}
                                    />
                                </ListItem>
                            );
                        },
                    )}
                </View>
            </View>
        </ContentLayout>
    );
};

export default ContactUsScreen;
