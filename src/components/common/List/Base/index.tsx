import React, { PropsWithChildren } from 'react';

import { ClassNameProps, ElementTagsProps } from '@/libs/@types';
import { joinArrayString } from '@/libs/utils';

import Animation from '@/components/common/Animation';
import DynamicWrapper from '@/components/common/DynamicWrapper';

export type BaseItemProps = React.HTMLAttributes<HTMLLIElement> & PropsWithChildren;

export type BaseProps = {
    as?: Extract<ElementTagsProps, 'ol' | 'ul'>;
    items?: BaseItemProps[];
    liClassName?: ClassNameProps['className'];
    hasAnimation?: boolean;
} & React.HTMLAttributes<HTMLUListElement>;

const Base = ({
    as: List = 'ul',
    items = [],
    className,
    liClassName,
    hasAnimation,
    ...props
}: BaseProps): React.ReactElement | null => {
    const listClass = joinArrayString(['list', className]);

    if (!items || items.length === 0) return null;

    return (
        <List
            className={listClass}
            {...props}>
            {items.map(({ children, className, ...props }: BaseItemProps, i: number) => {
                const liClass = joinArrayString(['list__item', liClassName, className]);

                let wrapperProps = {};
                if (hasAnimation) wrapperProps = Object.assign(wrapperProps, { type: 'fade-in' });

                return (
                    <DynamicWrapper
                        as={hasAnimation ? Animation : undefined}
                        key={i}
                        {...wrapperProps}>
                        <li
                            {...props}
                            className={liClass}>
                            {children}
                        </li>
                    </DynamicWrapper>
                );
            })}
        </List>
    );
};

export default Base;
