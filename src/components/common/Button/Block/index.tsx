import React from 'react';

import { joinArrayString } from '@/libs/utils';

import Base, { BaseProps } from '@/components/common/Button/Base';

export type BlockProps = {
    variant?: 'block';
    size?: 'sm' | 'md';
} & BaseProps;

const Block = ({
    variant = 'block',
    color = 'light',
    size = 'md',
    className,
    ...props
}: BlockProps): React.ReactElement => {
    const buttonClass = joinArrayString([
        'btn--block',
        size === 'sm' ? 'btn--sm' : undefined,
        size === 'md' ? 'btn--md' : undefined,
        className,
    ]);

    return (
        <Base
            className={buttonClass}
            color={color}
            {...props}
        />
    );
};

export default Block;
