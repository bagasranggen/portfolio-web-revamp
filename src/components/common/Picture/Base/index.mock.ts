import { createPicsumImage } from '@/libs/factory/createPicsumImage';
import { createPictureImage } from '@/libs/factory/createPictureImage';

import { BaseProps } from '@/components/common/Picture';

export const BASE_PICTURE_ITEM: BaseProps['items'] = [
    // createPicsumImage({ width: 1920, height: 1080, media: 992, sizes: '(min-width: 992px) 100vw' }),
    // createPicsumImage({ width: 1200, height: 675, sizes: '100vw' }),
    createPictureImage({
        item: createPicsumImage({ width: 1920, height: 1080 }),
        srcSet: [createPicsumImage({ width: 3840, height: 2160 })],
        media: 992,
        sizes: '(min-width: 992px) 100vw',
        loading: 'eager',
    }),
    createPictureImage({
        item: createPicsumImage({ width: 1200, height: 675 }),
        srcSet: [createPicsumImage({ width: 2400, height: 1350 })],
        sizes: '100vw',
        loading: 'eager',
    }),
];
