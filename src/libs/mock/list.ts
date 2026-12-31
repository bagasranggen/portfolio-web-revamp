import { LocaleProps } from '@/libs/@types';
import { LOCALES_HANDLES } from '@/libs/constants/lang';

import { SocialProps } from '@/components/common/List';
import { NavigationDialogItemProps } from '@/components/layout/Navigation';

const IS_MULTI_LANGUAGE = process.env.NEXT_PUBLIC_FF_MULTI_LANGUAGE === '1';

export const LIST_SOCIAL: SocialProps['items'] = [
    {
        link: {
            href: 'mailto:bagas.ranggen@gmail.com',
        },
        children: 'Email',
    },
    {
        link: {
            href: '#',
        },
        children: 'Linkedin',
    },
    {
        link: {
            href: '#',
        },
        children: 'Instagram',
    },
];

export const LIST_NAVIGATION: Partial<Record<LocaleProps, NavigationDialogItemProps[]>> = {
    [LOCALES_HANDLES.EN]: [
        {
            href: IS_MULTI_LANGUAGE ? `/${LOCALES_HANDLES.EN}` : '/',
            children: 'Home',
        },
        {
            href: IS_MULTI_LANGUAGE ? `/${LOCALES_HANDLES.EN}/works` : '/works',
            children: 'Works',
        },
        {
            href: IS_MULTI_LANGUAGE ? `/${LOCALES_HANDLES.EN}/about` : '/about',
            children: 'About',
        },
    ],
    [LOCALES_HANDLES.JP]: [
        {
            href: `/${LOCALES_HANDLES.JP}`,
            children: '自宅',
        },
        {
            href: `/${LOCALES_HANDLES.JP}/works`,
            children: '作品',
        },
        {
            href: `/${LOCALES_HANDLES.JP}/about`,
            children: '約',
        },
    ],
};
