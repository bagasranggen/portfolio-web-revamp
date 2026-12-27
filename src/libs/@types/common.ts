import React, { ExoticComponent, FragmentProps, JSX } from 'react';
import { LocaleProps } from '@/libs/@types/lang';

export type BaseComponentProps<Ref, Props = unknown> = {
    ref?: React.Ref<Ref>;
} & Props;

export type Component<Props> = {
    (props: Props): React.ReactElement | null;
};

export type RefComponent<Props, Element> = React.ForwardRefExoticComponent<Props & React.RefAttributes<Element>>;

export type ClassNameProps = Pick<React.HTMLAttributes<HTMLElement>, 'className'>;

export type ArrayStringProps = string | string[];

export type ElementTagsProps = keyof JSX.IntrinsicElements;

export type FragmentTagsProps = ExoticComponent<FragmentProps>;

export type BreakpointsProps = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export type PageIndexProps<Props> = {
    entries: Props;
};

export type PageDataProps<Props> = {
    lang?: LocaleProps;
} & Props;

export type PageDataReturnProps<Props> = Promise<
    {
        // meta?: Metadata;
    } & Props
>;
