import preview from '@storybook/preview';

import { fn } from 'storybook/test';

import Base from './index';
import { BASE_PICTURE_ITEM } from '@/components/common/Picture/Base/index.mock';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = preview.meta({
    title: 'Common/Picture/Base',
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
    args: { onClick: fn() },
});

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default = meta.story({
    args: {
        className: 'picture-class',
        imageClassName: 'image-class',
        items: BASE_PICTURE_ITEM,
        onClick: () => {
            const target: any = document.querySelector('.image-class');

            if (!target) return;

            console.table({
                currentSrc: target.currentSrc,
                expectedSourceSize: target.getBoundingClientRect().width * window.devicePixelRatio,
                viewportWidth: window.innerWidth,
                dpr: window.devicePixelRatio,
                sizes: target.sizes,
                renderedWidth: target.getBoundingClientRect().width,
                naturalWidth: target.naturalWidth,
                devicePixelRatio: window.devicePixelRatio,
            });
        },
    },
});
