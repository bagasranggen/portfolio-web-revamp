import React from 'react';

import Columns from '@/components/common/Columns';
import Heading, { BaseProps } from '@/components/common/Heading';
import Container from '@/components/common/Container';
import Animation, { BannerTextProps } from '@/components/common/Animation';

export type TextProps = {
    title: BaseProps['children'];
    description?: React.ReactNode;
    animation?: Pick<BannerTextProps, 'id'>;
} & Pick<BaseProps, 'children'>;

const Text = ({ animation, title, description, children }: TextProps): React.ReactElement => {
    const animationClassInit = 'animation--init';

    return (
        <Animation
            as="section"
            type="banner-text"
            className="container banner banner--text"
            options={animation}>
            <Columns className="justify-between">
                <Columns.Column lg={2}>
                    <Animation
                        order={1}
                        className={animationClassInit}>
                        <Heading
                            as="h1"
                            className="banner__title">
                            {children}
                        </Heading>
                    </Animation>
                </Columns.Column>

                <Columns.Column lg={7}>
                    <Animation
                        order={2}
                        className={animationClassInit}>
                        <Heading
                            as="h2"
                            className="heading heading--title banner__heading">
                            {title}
                        </Heading>
                    </Animation>

                    {description && (
                        <Animation
                            as="div"
                            order={3}
                            className={animationClassInit + ' banner__description'}>
                            <>{description}</>
                        </Animation>
                    )}
                </Columns.Column>
            </Columns>
        </Animation>
    );
};

export default Text;
