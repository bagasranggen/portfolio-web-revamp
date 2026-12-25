import React from 'react';

import { ArrayStringProps, BaseComponentProps, ElementTagsProps } from '@/libs/@types';
import { joinArrayString } from '@/libs/utils';

import Link, { LinkProps } from '@/components/common/Link';

export type BaseCommonProps = {
    color?: 'dark' | 'light';
    cleanClassName?: boolean;
};

export type BaseAnchorProps = { as?: 'anchor' } & LinkProps & BaseCommonProps & BaseComponentProps<HTMLAnchorElement>;

export type BaseButtonProps = { as?: 'button' } & React.ButtonHTMLAttributes<HTMLButtonElement> &
    BaseCommonProps &
    BaseComponentProps<HTMLButtonElement>;

export type BaseDivProps = { as?: Extract<ElementTagsProps, 'div' | 'span'> } & React.HTMLAttributes<HTMLDivElement> &
    BaseCommonProps &
    BaseComponentProps<HTMLDivElement>;

export type BaseProps = BaseAnchorProps | BaseButtonProps | BaseDivProps;

const Base = ({ ref, as, children, className, color, cleanClassName, ...props }: BaseProps): React.ReactElement => {
    let btnClass: ArrayStringProps = [];
    if (!cleanClassName) btnClass.push('btn');
    if (color === 'dark') btnClass.push('btn--dark');
    if (color === 'light') btnClass.push('btn--light');
    if (className) btnClass.push(className);
    btnClass = joinArrayString(btnClass);

    if (as === 'anchor') {
        return (
            <Link
                ref={ref as React.ForwardedRef<HTMLAnchorElement>}
                className={btnClass}
                {...(props as LinkProps)}>
                {children}
            </Link>
        );
    }

    if (as === 'button') {
        return (
            <button
                ref={ref as React.ForwardedRef<HTMLButtonElement>}
                className={btnClass}
                {...(props as Omit<BaseButtonProps, 'as'>)}>
                {children}
            </button>
        );
    }

    let Wrapper: any = 'div';
    if (as) Wrapper = as;

    return (
        <Wrapper
            ref={ref as React.ForwardedRef<HTMLDivElement>}
            className={btnClass}
            {...props}>
            {children}
        </Wrapper>
    );
};

export default Base;
