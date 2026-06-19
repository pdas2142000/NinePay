import { Text, View } from 'react-native';
import React from 'react';
import { ContactUsScreenStyles as styles } from './styles';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import useContactUsViewModel from '../../../../viewmodels/content-viewmodels/contact-us/useContactUsViewModel';
import { ContactOption } from 'src/models/content-models/contact-us/contactUs.model';
import ListItem from '@comp/list-item/ListItem';
import ListData from './ListData';

const ContactUsScreen = () => {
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
                        Have questions or need support? Contact us through
                        Email, Call, or WhatsApp.
                    </Text>
                </View>
                <View style={styles.np_list_box}>
                    {contactOption?.map(
                        (item: ContactOption, index: number) => {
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
