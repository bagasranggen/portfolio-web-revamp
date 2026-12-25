import React, { PropsWithChildren } from 'react';
import { BaseComponentProps } from '@/libs/@types';

export type BaseItemProps = PropsWithChildren & BaseComponentProps<HTMLDivElement>;

const BaseItem = ({ ref, children }: BaseItemProps): React.ReactElement => {
    return (
        <div
            ref={ref}
            className="marquee__item">
            {children}
        </div>
    );
};

export default BaseItem;
