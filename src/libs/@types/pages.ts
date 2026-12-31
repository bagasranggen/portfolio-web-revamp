import { ObjectProps } from './common';
import { Dictionary, LocaleProps } from './lang';

export type PageProps = Record<'params' | 'searchParams', Promise<ObjectProps<string | string[] | undefined>>>;

export type PageIndexProps<TypeHandle = unknown, Props = unknown> = {
    typeHandle?: TypeHandle;
    entries: Props;
};

export type PageDataProps = {
    locale?: LocaleProps;
    uri?: string;
    dic?: Dictionary;
};

export type PageDataReturnProps<Props> = Promise<
    {
        // meta?: Metadata;
    } & Props
>;
