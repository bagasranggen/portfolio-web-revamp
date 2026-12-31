import { getImageProps, ImageProps } from 'next/image';

import { ArrayStringProps } from '@/libs/@types';
import { getEnvFeature } from '@/libs/utils/getEnvFeature';
import { joinArrayString } from '@/libs/utils/joinArrayString';

import { BaseItemProps } from '@/components/common/Picture';

export type CreatePictureImageProps = {
    item: Pick<ImageProps, 'src' | 'width' | 'height' | 'alt'> & Pick<BaseItemProps, 'type'>;
    srcSet?: (Pick<ImageProps, 'src' | 'width' | 'height' | 'alt'> | undefined)[];
    media?: number;
} & Pick<BaseItemProps, 'sizes' | 'loading'>;

export const createPictureImage = ({ item, srcSet, media, sizes, loading }: CreatePictureImageProps): BaseItemProps => {
    const { isNextImage } = getEnvFeature();

    let data: BaseItemProps = Object.assign(item, { srcSet: item?.src, sizes, loading } as BaseItemProps);

    if (isNextImage && item) {
        const { props } = getImageProps({
            src: item?.src,
            width: item?.width,
            height: item?.height,
            loading,
            sizes,
            alt: item?.alt,
        });

        data = {
            src: props?.src,
            srcSet: props?.srcSet,
            width: props?.width,
            height: props?.height,
            loading: props?.loading,
            sizes: props?.sizes,
            alt: props?.alt,
            type: item?.type,
        };
    }

    if (media && media > 0) {
        data = Object.assign(data ?? {}, { media: `(min-width: ${media}px)` });
    }

    if (!isNextImage && srcSet && srcSet.length) {
        let tmpSrcSet: ArrayStringProps = [];
        if (data?.srcSet && data?.width) tmpSrcSet.push(`${data.srcSet} ${data.width}w`);

        srcSet.forEach((item) => {
            if (item?.src && item?.width) tmpSrcSet.push(`${item.src} ${item.width}w`);
        });

        data = Object.assign(data ?? {}, { srcSet: joinArrayString(tmpSrcSet, ', ') });
    }

    return data;
};
