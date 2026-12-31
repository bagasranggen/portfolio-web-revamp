import React, { PropsWithChildren } from 'react';

import { joinArrayString } from '@/libs/utils';

import Inline, { InlineProps } from '@/components/common/List/Inline';
import Link, { LinkProps } from '@/components/common/Link';

export type SocialItemProps = PropsWithChildren<{
    link?: LinkProps;
}>;

export type SocialProps = {
    items: SocialItemProps[];
} & InlineProps;

const Social = ({ items: itemsProps, className, ...props }: SocialProps): React.ReactElement => {
    const items: InlineProps['items'] = [];

    if (itemsProps && itemsProps.length > 0) {
        itemsProps.forEach(({ children, link }) => {
            let element = <>{children}</>;
            if (link) element = <Link {...link}>{children}</Link>;

            items.push({
                children: element,
            });
        });
    }

    const listClass = joinArrayString(['list--social', className]);

    return (
        <Inline
            {...props}
            className={listClass}
            items={items}
        />
    );
};

export default Social;
