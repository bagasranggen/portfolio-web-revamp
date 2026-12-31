import { cleanArrayString, CleanArrayStringProps } from '@/libs/utils/cleanArrayString';

export const joinArrayString = (arr: CleanArrayStringProps, join: string = ' ') => cleanArrayString(arr).join(join);
