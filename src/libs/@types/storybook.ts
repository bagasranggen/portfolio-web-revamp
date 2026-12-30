import React from 'react';

export type StoryArgs<T extends React.ElementType> = {
    args: React.ComponentProps<T>;
};
