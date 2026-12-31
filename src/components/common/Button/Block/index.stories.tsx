import preview from '@storybook/preview';

import { fn } from 'storybook/test';

import Base from './index';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = preview.meta({
    title: 'Common/Button/Block',
    component: Base,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: 'centered',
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
        as: 'anchor',
        href: '#',
        children: 'Anchor button',
    },
});

// export const Medium = meta.story({
//     args: {
//         as: 'anchor',
//         href: '#',
//         size: 'md',
//         children: 'Anchor button',
//     },
// });

export const Small = meta.story({
    args: {
        as: 'anchor',
        href: '#',
        size: 'sm',
        children: 'Anchor button',
    },
});

// export const Button = meta.story({
//     args: {
//         as: 'button',
//         type: 'button',
//         children: 'Button button',
//         onClick: () => {
//             console.log('click!');
//         },
//     },
// });
//
// export const Div = meta.story({
//     args: {
//         children: 'Div button',
//         onClick: () => {
//             console.log('click!');
//         },
//     },
// });
