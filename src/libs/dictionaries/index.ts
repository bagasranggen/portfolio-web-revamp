// import 'server-only';

import { LOCALES_HANDLES } from '@/libs/constants';
import { Dictionary, LocaleProps } from '@/libs/@types';

export const dictionaries: Record<LocaleProps, () => Promise<Dictionary>> = {
    [LOCALES_HANDLES.EN]: () => import('./dic/en.json').then((module) => module.default),
    [LOCALES_HANDLES.JP]: () => import('./dic/ja.json').then((module) => module.default),
};
