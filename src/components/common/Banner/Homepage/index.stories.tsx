import preview from '@storybook/preview';

import { fn } from 'storybook/test';

import { splitFakerParagraphs } from '@/libs/utils';

import { faker } from '@faker-js/faker';
import parse from 'html-react-parser';

import Base from './index';
import { BANNER_HOMEPAGE_MEDIA } from '@/components/common/Banner/Homepage/index.mock';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = preview.meta({
    title: 'Common/Banner/Homepage',
    component: Base,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: 'fullscreen',
    },
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    // tags: ['autodocs'],
    // More on argTypes: https://storybook.js.org/docs/api/arg-types
    argTypes: {
        // backgroundColor: { control: 'color' },
    },
    // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
    // args: { onClick: fn() },
});

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default = meta.story({
    args: {
        media: BANNER_HOMEPAGE_MEDIA,
        description: parse(splitFakerParagraphs(faker.lorem.paragraphs(3))),
        label: 'Frontend Developer',
        children: 'Bagas Ranggen',
    },
});

export const WithoutMedia = meta.story({
    args: {
        // media: BANNER_HOMEPAGE_MEDIA,
        description: parse(splitFakerParagraphs(faker.lorem.paragraphs(3))),
        label: 'Frontend Developer',
        children: 'Bagas Ranggen',
    },
});
