import preview from '@storybook/preview';

import { fn } from 'storybook/test';

import { getRandomNumber } from '@/libs/utils';
import { createArrayFromNumber } from '@/libs/factory';

import { faker } from '@faker-js/faker';

import Base from './index';
import Container from '@/components/common/Container';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = preview.meta({
    title: 'Common/List/Social',
    component: Base,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: 'fullscreen',
    },
    decorators: [
        (Story) => (
            <Container>
                <Story />
            </Container>
        ),
    ],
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
        as: 'ol',
        items: createArrayFromNumber(6).map((_, i) => {
            const isOdd = i % 2 === 0;

            let link = undefined;
            if (isOdd) {
                link = Object.assign(link ?? {}, {
                    href: '#',
                });
            }

            return {
                children: faker.book.title(),
                link,
            };
        }),
    },
});

export const WithAnimation = meta.story({
    args: {
        as: 'ol',
        hasAnimation: true,
        items: createArrayFromNumber(6).map((_) => {
            return {
                children: faker.book.title(),
            };
        }),
    },
});
