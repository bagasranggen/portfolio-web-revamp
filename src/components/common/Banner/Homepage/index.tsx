import React, { PropsWithChildren } from 'react';

import { joinArrayString } from '@/libs/utils';

import Container from '@/components/common/Container';
import Heading, { BaseProps as HeadingBaseProps } from '@/components/common/Heading';
import Columns from '@/components/common/Columns';
import Picture, { BaseProps } from '@/components/common/Picture';
import Animation from '@/components/common/Animation';

export type HomepageProps = PropsWithChildren<{
    media?: BaseProps['items'];
    description?: React.ReactNode;
    label?: HeadingBaseProps['children'];
}>;

const Homepage = ({ media, description, label, children }: HomepageProps): React.ReactElement => {
    const animationClassInit = 'animation--init';
    const hasMedia = !!(media && media.length);

    return (
        <Animation
            as="section"
            className="banner banner--homepage"
            type="banner-homepage">
            <Container className="pt-5 pb-10">
                <Columns
                    className="items-end"
                    gutterY={3}>
                    <Columns.Column
                        lg={hasMedia ? 6 : 4}
                        offset={{ lg: 1 }}>
                        {hasMedia && (
                            <Animation order={1}>
                                <Picture
                                    className="banner__media"
                                    items={media}
                                />
                            </Animation>
                        )}
                    </Columns.Column>

                    <Columns.Column
                        lg={hasMedia ? 4 : 6}
                        offset={{ lg: 1 }}
                        className="max-lg:hidden">
                        {description && (
                            <Animation
                                as="div"
                                order={4}
                                className={joinArrayString(['banner__description mb-8', animationClassInit])}>
                                <>{description}</>
                            </Animation>
                        )}
                    </Columns.Column>
                </Columns>

                {label && (
                    <Animation
                        order={3}
                        className={animationClassInit}>
                        <Heading
                            as="h2"
                            className="banner__label">
                            {label}
                        </Heading>
                    </Animation>
                )}

                <Animation
                    order={2}
                    className={animationClassInit}>
                    <Heading
                        as="h1"
                        className="banner__heading">
                        {children}
                    </Heading>
                </Animation>
            </Container>
        </Animation>
    );
};

export default Homepage;
