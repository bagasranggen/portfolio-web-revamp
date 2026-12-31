'use client';

import React, { PropsWithChildren } from 'react';

import { ProgressProvider } from '@bprogress/next/app';

export default function Template({ children }: PropsWithChildren) {
    return (
        <ProgressProvider
            height="2px"
            color="var(--color-porto-d-primary)"
            options={{ showSpinner: false }}
            shallowRouting>
            {children}
        </ProgressProvider>
    );
}
