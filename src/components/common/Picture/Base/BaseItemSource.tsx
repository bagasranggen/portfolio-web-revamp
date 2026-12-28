import React from 'react';

import { BaseItemProps } from '@/components/common/Picture/Base';

const BaseItemSource = ({ media, srcSet, width, height, sizes, type }: BaseItemProps) => {
    const props: React.SourceHTMLAttributes<HTMLSourceElement> = { srcSet, width, height, sizes, media, type };

    return <source {...props} />;
};

export default BaseItemSource;
