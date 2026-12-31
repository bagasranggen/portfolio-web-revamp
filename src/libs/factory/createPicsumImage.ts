import { ImageProps } from 'next/image';
// import BaseItem from '@/components/common/Marquee/Base/BaseItem';
import { BaseProps, BaseItemProps } from '@/components/common/Picture';

export type CreatePicsumImageProps = {
    id?: number;
    width?: number;
    height?: number;
    hasRetina?: boolean;
    media?: number;
    sizes?: string;
    type?: 'webp';
};

export const createPicsumImage = ({
    id = 237,
    width = 800,
    height = 600,
    hasRetina,
    media,
    sizes,
    type,
}: CreatePicsumImageProps): Pick<ImageProps, 'src' | 'width' | 'height' | 'alt'> & Pick<BaseItemProps, 'type'> => {
    let imageType = '';
    if (type === 'webp') imageType = '.webp';

    let dimension = { width, height };
    if (hasRetina && width && height) dimension = { width: width * 2, height: height * 2 };

    let srcRetina = undefined;
    if (hasRetina) srcRetina = `https://picsum.photos/id/${id}/${dimension?.width}/${dimension?.height}${imageType}`;

    return {
        src: `https://picsum.photos/id/${id}/${width}/${height}${imageType}`,
        // srcRetina,
        alt: `${width}x${height}`,
        // media,
        // sizes,
        ...dimension,
        type: type === 'webp' ? 'image/webp' : 'image/jpg',
    };
};
