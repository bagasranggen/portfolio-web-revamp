import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { INITIAL_VIEWPORTS } from 'storybook/viewport';

import ContextProvider from '../src/store/context';
import localFont from 'next/font/local';

const murecho = localFont({
    src: [
        {
            path: '../src/assets/fonts/Murecho/Murecho-Black.woff2',
            weight: '900',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-ExtraBold.woff2',
            weight: '800',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-Bold.woff2',
            weight: '700',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-SemiBold.woff2',
            weight: '600',
            style: 'normal',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-Medium.woff2',
            weight: '500',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-Regular.woff2',
            weight: '400',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-Light.woff2',
            weight: '300',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-ExtraLight.woff2',
            weight: '200',
        },
        {
            path: '../src/assets/fonts/Murecho/Murecho-Thin.woff2',
            weight: '100',
        },
    ],
    variable: '--font-murecho',
});

type ViewportProps = Record<
    string,
    {
        name: string;
        styles: Record<'width' | 'height', string>;
        type: 'desktop' | 'mobile';
    }
>;

const desktopViewPorts: ViewportProps = {
    '1360x768': {
        name: '1360x768',
        styles: {
            width: '1360px',
            height: '768px',
        },
        type: 'desktop',
    },
    '1440x768': {
        name: '1440x768',
        styles: {
            width: '1440px',
            height: '768px',
        },
        type: 'desktop',
    },
    '1920x1080': {
        name: '1920x1080',
        styles: {
            width: '1920px',
            height: '1080px',
        },
        type: 'desktop',
    },
};

export default definePreview({
    addons: [addonA11y(), addonDocs()],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        viewport: {
            options: {
                iphonese2: INITIAL_VIEWPORTS.iphonese2,
                iphone14promax: INITIAL_VIEWPORTS.iphone14promax,
                ipad: INITIAL_VIEWPORTS.ipad,
                ipad12p: INITIAL_VIEWPORTS.ipad12p,
                ...desktopViewPorts,
            },
        },
    },
    decorators: [
        (Story) => (
            <>
                <style>{`
                    :root { 
                        --font-murecho: "${murecho.style.fontFamily}"; 
                    }
                `}</style>

                <ContextProvider>
                    <Story />
                </ContextProvider>
            </>
        ),
    ],
});
