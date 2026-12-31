import preview from '@storybook/preview';

import { fn } from 'storybook/test';

import Base from './index';
import { NAVIGATION_ITEMS, NAVIGATION_MEDIA } from '@/components/layout/Navigation/index.mock';
import { FOOTER_SOCIAL_WITH_LINK } from '@/components/layout/Footer/index.mock';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = preview.meta({
    title: 'Layout/Main',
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
        navigation: {
            button: {
                open: 'menu',
                close: 'close',
            },
            items: NAVIGATION_ITEMS,
            media: NAVIGATION_MEDIA,
        },
        footer: {
            social: FOOTER_SOCIAL_WITH_LINK,
        },
    },
});
