import { LIST_NAVIGATION, LIST_SOCIAL } from '@/libs/mock';
import { LOCALES, LOCALES_DEFAULT, THEMES } from '@/libs/constants';
import { PageDataProps } from '@/libs/@types';

import { LayoutProps } from '@/components/layout/Layout';
import { NAVIGATION_MEDIA } from '@/components/layout/Navigation/index.mock';

export const LayoutData = async ({
    locale = LOCALES_DEFAULT,
    dic,
}: PageDataProps): Promise<Pick<LayoutProps, 'navigation' | 'footer'>> => {
    return {
        navigation: {
            media: NAVIGATION_MEDIA,
            items: LIST_NAVIGATION[locale],
            button: {
                open: dic?.navigation?.button?.open,
                close: dic?.navigation?.button?.close,
            },
            activeLocale: locale,
            locales: LOCALES,
            themes: THEMES,
        },
        footer: {
            social: LIST_SOCIAL,
        },
    };
};
