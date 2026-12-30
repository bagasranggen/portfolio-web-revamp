import React from 'react';

import { LIST_SOCIAL } from '@/libs/mock';
import { joinArrayString } from '@/libs/utils';

import Heading, { BaseProps as BaseHeadingProps } from '@/components/common/Heading';
import Columns from '@/components/common/Columns';
import Picture, { BaseProps as BasePictureProps } from '@/components/common/Picture';
import List, { SocialProps } from '@/components/common/List';

export type AboutProfileProps = {
    heading?: BaseHeadingProps['children'];
    media?: BasePictureProps['items'];
    title?: BaseHeadingProps['children'];
    description?: React.ReactNode;
    social?: SocialProps['items'];
};

const AboutProfile = ({ heading, media, title, description, social }: AboutProfileProps): React.ReactElement => {
    return (
        <>
            {heading && (
                <Heading
                    variant="title"
                    className="mb-3">
                    {heading}
                </Heading>
            )}

            <Columns
                className="justify-between items-center"
                gutterY={3}
                gutterX={{
                    lg: 10,
                }}>
                <Columns.Column
                    md={5}
                    // lg="auto"
                    lg={6}>
                    {media && media.length > 0 && (
                        <Picture
                            // className="block lg:max-w-30 xl:max-w-38"
                            items={media}
                        />
                    )}
                </Columns.Column>

                <Columns.Column md={6}>
                    {title && <Heading variant="title">{title}</Heading>}

                    {description && <div className={joinArrayString([title ? 'mt-3' : undefined])}>{description}</div>}

                    {social && social.length > 0 && (
                        <List.Social
                            className="mt-3 text-sm font-medium tracking-[.5rem]"
                            // items={LIST_SOCIAL}
                            items={social}
                        />
                    )}
                </Columns.Column>
            </Columns>
        </>
    );
};

export default AboutProfile;
