import { useQuery } from '@tanstack/react-query';
import { getSocialLinks } from './socialLinks.api';

export const useSocialLinks = () =>
    useQuery({
        queryKey: ['company_social_links'],
        queryFn: getSocialLinks,
    });
