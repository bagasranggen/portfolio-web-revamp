import { LocaleProps } from '@/libs/@types';
import { LOCALES, LOCALES_HANDLES } from '@/libs/constants/lang';

export const getLangFromUri = (uri?: string) => {
    let data: LocaleProps = LOCALES_HANDLES.EN; // Fallback to en

    if (uri) {
        const [lang] = uri.split('/');
        const isLangSupported = LOCALES.includes(lang as LocaleProps);

        if (isLangSupported) data = lang as LocaleProps;
    }

    return data;
};
