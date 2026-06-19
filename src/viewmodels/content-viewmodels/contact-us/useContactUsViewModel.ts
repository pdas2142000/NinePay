/**React Imports */
import { Linking } from 'react-native';

/**Local Import */
import { ContactOptionType } from '../../../models/content-models/contact-us/contactUs.model';

/**Icons */
import EmailIcon from '@svgs/contact-us/email.svg';
import PhoneCallIcon from '@svgs/contact-us/call.svg';
import WhatsappIcon from '@svgs/contact-us/whatsapp.svg';
import useScrollHandler from '@hooks/useScrollHandler';

/**Main Export */
const useContactUsViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();

    const contactOption: ContactOptionType[] = [
        {
            type: 'email',
            title: 'Email Us',
            value: 'support@example.com',
            action: 'mailto:support@example.com',
            Icon: EmailIcon,
            size: 20,
        },
        {
            type: 'call',
            title: 'Call Us',
            value: '+91 9831738630',
            action: 'tel:+911234567890',
            Icon: PhoneCallIcon,
            size: 19,
        },
        {
            type: 'whatsapp',
            title: 'WhatsApp',
            value: '+91 9831738630',
            action: 'https://wa.me/919831738630',
            Icon: WhatsappIcon,
            size: 22,
        },
    ];
    const handdleClickAction = async (action: string) => {
        try {
            await Linking.openURL(action);
        } catch (error) {
            console.log(error);
        }
    };

    return {
        contactOption,
        scrollY,
        onScroll,
        scrollRef,
        handdleClickAction,
    };
};

export default useContactUsViewModel;
