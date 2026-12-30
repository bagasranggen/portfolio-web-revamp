import { ObjectProps } from './common';
import { LocaleProps } from './lang';

export type PageProps = Record<'params' | 'searchParams', Promise<ObjectProps<string | string[] | undefined>>>;

export type PageIndexProps<TypeHandle = unknown, Props = unknown> = {
    typeHandle?: TypeHandle;
    entries: Props;
};

export type PageDataProps = {
    lang?: LocaleProps;
    uri?: string;
};

export type PageDataReturnProps<Props> = Promise<
    {
        // meta?: Metadata;
    } & Props
>;
