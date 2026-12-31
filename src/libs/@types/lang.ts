import en from '@/libs/dictionaries/dic/en.json';
import { dictionaries } from '@/libs/dictionaries';
import { LOCALES_HANDLES } from '@/libs/constants';

export type LocaleProps = (typeof LOCALES_HANDLES)[keyof typeof LOCALES_HANDLES];

export type Locale = keyof typeof dictionaries;

export type Dictionary = typeof en;
