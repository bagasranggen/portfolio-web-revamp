import React from 'react';

import { BaseItemProps } from '@/components/common/Picture/Base';

const BaseItemImg = ({
    className,
    src,
    srcSet,
    width,
    height,
    loading,
    sizes,
    alt,
}: BaseItemProps): React.ReactElement => {
    const imgProps: React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement> = {
        src,
        srcSet,
        width,
        height,
        loading,
        sizes,
        className,
    };

    return (
        <img
            {...imgProps}
            alt={alt}
        />
    );
};

export default BaseItemImg;
