import { Linking } from 'react-native';
import { useScrollHandler } from '@hooks';
import { useToast } from '@store/toast/toast.selector';
import FacebookIcon from '@svgs/social/facebook.svg';
import YoutubeIcon from '@svgs/social/youtube.svg';
import InstagramIcon from '@svgs/social/instagram.svg';
import LinkedinIcon from '@svgs/social/linkedin.svg';
import PlaystoreIcon from '@svgs/social/google-play.svg';
import { useSocialLinks } from '../api/socialLinks.query';
import type { SocialLinksResponse } from '../model/socialLinks.model';

const socialChannels = [
    {
        key: 'companyFacebook',
        title: 'Facebook',
        Icon: FacebookIcon,
        hint: 'Follow our latest updates',
    },
    {
        key: 'companyYoutube',
        title: 'YouTube',
        Icon: YoutubeIcon,
        hint: 'Watch our latest videos',
    },
    {
        key: 'companyX',
        title: 'X',
        Icon: InstagramIcon,
        hint: 'Join the conversation',
    },
    {
        key: 'companyLinkedin',
        title: 'LinkedIn',
        Icon: LinkedinIcon,
        hint: 'Connect with us professionally',
    },
    {
        key: 'companyPlaystoreApp',
        title: 'Google Play',
        Icon: PlaystoreIcon,
        hint: 'Explore our app on Google Play',
    },
] satisfies {
    key: keyof SocialLinksResponse;
    title: string;
    Icon: typeof FacebookIcon;
    hint: string;
}[];

const useSocialLinksViewModel = () => {
    const scroll = useScrollHandler();
    const { showToast } = useToast();
    const { data, isPending, isError, refetch, isFetching } = useSocialLinks();
    const links = socialChannels.flatMap((channel) => {
        const value = data?.[channel.key];
        const url = typeof value === 'string' ? value.trim() : '';
        return url ? [{ ...channel, url }] : [];
    });

    console.log('links', links);
    const openLink = async (url: string) => {
        if (!/^https?:\/\/[^\s/]+(?:[/?#][^\s]*)?$/i.test(url)) {
            showToast('error', 'This social link is unavailable.');
            return;
        }
        try {
            await Linking.openURL(url);
        } catch {
            showToast('error', 'Unable to open this link. Please try again.');
        }
    };

    return {
        ...scroll,
        links,
        isPending,
        isError,
        refetch,
        isFetching,
        openLink,
    };
};

export default useSocialLinksViewModel;
