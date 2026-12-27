import { BaseProps } from '@/components/common/Picture';
import { createPicsumImage } from '@/libs/factory';

export const BASE_PICTURE_ITEM: BaseProps['items'] = [
    createPicsumImage({ width: 1920, height: 1080, media: 992, sizes: '(min-width: 992px) 100vw' }),
    createPicsumImage({ width: 1200, height: 675, sizes: '100vw' }),
];
