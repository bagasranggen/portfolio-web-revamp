import React, { PropsWithChildren } from 'react';

import { BaseComponentProps, ElementTagsProps } from '@/libs/@types';
import { joinArrayString } from '@/libs/utils';

export type BaseProps = {
    as?: Extract<ElementTagsProps, 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'>;
    variant?: 'title';
} & (React.HTMLAttributes<HTMLHeadingElement> & PropsWithChildren & BaseComponentProps<HTMLHeadingElement>);

const Base = ({ ref, as: Heading = 'h2', className, variant, children, ...props }: BaseProps): React.ReactElement => {
    const headingClass = joinArrayString([
        variant && 'heading',
        variant === 'title' ? 'heading--title' : undefined,
        className,
    ]);

    let headingProps = props;
    if (headingClass) headingProps = Object.assign(headingProps, { className: headingClass });

    return (
        <Heading
            ref={ref}
            {...headingProps}>
            {children}
        </Heading>
    );
};

export default Base;
