import { ImageProps } from 'next/image';

export type CreatePicsumImageProps = {
    id?: number;
    width?: number;
    height?: number;
    hasRetina?: boolean;
    media?: number;
    sizes?: string;
};

export const createPicsumImage = ({
    id = 237,
    width = 800,
    height = 600,
    hasRetina,
    media,
    sizes,
}: CreatePicsumImageProps): Pick<ImageProps, 'src' | 'width' | 'height' | 'alt'> => {
    let dimension = { width, height };
    if (hasRetina && width && height) dimension = { width: width * 2, height: height * 2 };

    let srcRetina = undefined;
    if (hasRetina) srcRetina = `https://picsum.photos/id/${id}/${dimension?.width}/${dimension?.height}`;

    return {
        src: `https://picsum.photos/id/${id}/${width}/${height}`,
        // srcRetina,
        alt: `${width}x${height}`,
        // media,
        // sizes,
        ...dimension,
    };
};
