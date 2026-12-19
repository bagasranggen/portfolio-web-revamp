import React, { PropsWithChildren } from 'react';

import { ArrayStringProps, BaseComponentProps, ElementTagsProps } from '@/libs/@types';
import { joinArrayString } from '@/libs/utils';

export type ContainerProps = {
    as?: Extract<ElementTagsProps, 'section' | 'div'>;
    fluid?: boolean;
} & (PropsWithChildren & React.HTMLAttributes<HTMLElement> & BaseComponentProps<HTMLDivElement>);

const Container = ({
    ref,
    as: Wrapper = 'div',
    className,
    children,
    fluid,
    ...props
}: ContainerProps): React.ReactElement => {
    let containerClass: ArrayStringProps = [];
    containerClass.push(fluid ? 'container-fluid' : 'container');
    if (className) containerClass.push(className);
    containerClass = joinArrayString(containerClass);

    return (
        <Wrapper
            ref={ref}
            className={containerClass}
            {...props}>
            {children}
        </Wrapper>
    );
};

export default Container;
