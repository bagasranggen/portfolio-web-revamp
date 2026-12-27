import { createPicsumImage } from '@/libs/factory/createPicsumImage';

import parse from 'html-react-parser';

import { HomepageProps, TextProps } from '@/components/common/Banner';

export const HOMEPAGE_BANNER: HomepageProps = {
    media: [
        createPicsumImage({ id: 88, width: 800, height: 605, hasRetina: true, media: 992 }),
        createPicsumImage({ id: 88, width: 450, height: 600 }),
    ],
    description: parse(
        `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. In pretium eleifend eros hendrerit commodo. Sed diam magna, egestas a rhoncus non.</p><p>Quisque consectetur non dolor et egestas. Donec et sagittis risus, sed hendrerit nibh</p>`
    ),
    label: 'Frontend Developer',
    children: 'Bagas Ranggen',
};

export const TEXT_BANNER: TextProps = {
    title: 'Lorem ipsum dolor sit amet, consectetur.',
    description: parse(
        `<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita illum labore odio officiis reprehenderit. Ad amet animi aut consequuntur delectus dicta iste laboriosam molestias nesciunt quaerat reiciendis sequi, similique sunt.</p>`
    ),
    children: 'Works',
};
