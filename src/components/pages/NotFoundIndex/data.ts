import { PageDataProps } from '@/libs/@types';

import { NotFoundIndexProps } from '@/components/pages/NotFoundIndex';

export const NotFoundData = ({ locale, dic }: PageDataProps): NotFoundIndexProps => {
    return {
        entries: {
            heading: dic?.notFound?.title,
            button: {
                href: locale ? `/${locale}` : '/',
                children: dic?.notFound?.button,
            },
        },
    };
};
