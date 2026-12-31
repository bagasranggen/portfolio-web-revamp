import React from 'react';

import { PageIndexProps } from '@/libs/@types';

import Heading, { BaseProps } from '@/components/common/Heading';
import Container from '@/components/common/Container';
import Columns from '@/components/common/Columns';
import Button, { BaseAnchorProps } from '@/components/common/Button';
import Animation from '@/components/common/Animation';

export type NotFoundIndexProps = PageIndexProps<
    'notFoundIndex',
    {
        heading?: BaseProps['children'];
        button?: Pick<BaseAnchorProps, 'href' | 'target' | 'children'>;
    }
>;

const NotFoundIndex = ({ entries }: NotFoundIndexProps): React.ReactElement => {
    return (
        <Container className="mt-header">
            <Columns
                className="py-20 items-end justify-center 2xl:justify-between"
                gutterY={10}>
                <Animation type="fade-in">
                    <Columns.Column xxl={7}>
                        <Heading.Fluid
                            as="h1"
                            wrapperClassName="-mt-13"
                            className="leading-none font-extralight pointer-events-none">
                            404
                        </Heading.Fluid>
                    </Columns.Column>
                </Animation>

                {(entries?.button?.href || entries?.heading) && (
                    <Animation
                        type="fade-in"
                        options={{
                            opacityDelay: 150,
                        }}>
                        <Columns.Column
                            xxl={4}
                            className="text-center 2xl:text-left">
                            {entries?.heading && <Heading variant="title">{entries.heading}</Heading>}

                            {entries?.button?.href && (
                                <Button.Block
                                    as="anchor"
                                    className="mt-4"
                                    {...entries.button}
                                />
                            )}
                        </Columns.Column>
                    </Animation>
                )}
            </Columns>
        </Container>
    );
};

export default NotFoundIndex;
