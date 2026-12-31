import React from 'react';

import { BaseComponentProps, ClassNameProps } from '@/libs/@types';

import BaseItemImg from '@/components/common/Picture/Base/BaseItemImg';
import BaseItemSource from '@/components/common/Picture/Base/BaseItemSource';

export type BaseItemProps = {
    media?: string;
    type?: string;
} & React.ImgHTMLAttributes<HTMLImageElement>;

export type BaseProps = {
    items?: BaseItemProps[];
    imageClassName?: ClassNameProps['className'];
} & (React.HTMLAttributes<HTMLPictureElement> & BaseComponentProps<HTMLPictureElement>);

const Base = ({ ref, items = [], imageClassName, ...props }: BaseProps): React.ReactElement | null => {
    if (!items || items.length === 0) return null;

    return (
        <picture
            ref={ref}
            {...props}>
            {items.map((item, i, arr) => {
                const Image = items.length - 1 === i ? BaseItemImg : BaseItemSource;
                const { alt, title, ...restItem } = item as any;

                let props = { ...restItem, alt };
                if (!alt && title) props = { ...props, alt: title };
                if (imageClassName && i === arr.length - 1) props = Object.assign(props, { className: imageClassName });

                return (
                    // eslint-disable-next-line jsx-a11y/alt-text
                    <Image
                        key={i}
                        {...props}
                    />
                );
            })}
        </picture>
    );
};

export default Base;
