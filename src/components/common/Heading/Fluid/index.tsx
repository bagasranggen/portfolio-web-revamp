'use client';

import React, { Ref } from 'react';

import { ClassNameProps } from '@/libs/@types';
import { joinArrayString } from '@/libs/utils';

import { useMeasure } from 'react-use';

import Base, { BaseProps } from '@/components/common/Heading/Base';

export type FluidProps = {
    wrapperClassName?: ClassNameProps['className'];
} & BaseProps;

const Fluid = ({ children, className, wrapperClassName, ...props }: FluidProps): React.ReactElement => {
    const [wrapperRef, { width: wrapperWidth }] = useMeasure();
    const [headingRef, { width: headingWidth, height: headingHeight }] = useMeasure();

    const scale = wrapperWidth / headingWidth;
    const scaleHeightDiff = headingHeight * (scale - 1);

    const headingStyle: React.CSSProperties = {
        ...(scale ? { '--scale': scale } : {}),
        ...(scaleHeightDiff ? { '--scale-height-diff': `${scaleHeightDiff}px` } : {}),
    } as React.CSSProperties;

    const headingClass = joinArrayString(['heading heading--fluid', className]);

    const wrapperClass = joinArrayString([
        'opacity-100 transition-opacity',
        !scale ? 'opacity-0!' : undefined,
        wrapperClassName,
    ]);

    return (
        <div
            ref={wrapperRef as Ref<HTMLDivElement>}
            className={wrapperClass}>
            <Base
                {...props}
                ref={headingRef as Ref<HTMLHeadingElement>}
                className={headingClass}
                style={headingStyle}>
                {children}
            </Base>
        </div>
    );
};

export default Fluid;
