import React from 'react';

import { PageIndexProps } from '@/libs/@types';

import Banner, { TextProps } from '@/components/common/Banner';
import Cards, { BlockProps } from '@/components/common/Cards';
import Container from '@/components/common/Container';

export type WorksIndexProps = PageIndexProps<
    'worksIndex',
    {
        banner?: Pick<TextProps, 'title' | 'children' | 'description'>;
        portfolios?: BlockProps['items'];
    }
>;

const WorksIndex = ({ entries }: WorksIndexProps): React.ReactElement => {
    return (
        <>
            {entries?.banner && (
                <Banner.Text
                    animation={{
                        id: 'banner-text',
                    }}
                    {...entries.banner}
                />
            )}

            {entries?.portfolios && entries.portfolios.length > 0 && (
                <section className="mt-10 mb-18">
                    <Container>
                        <Cards.Block
                            items={entries.portfolios}
                            animation={{
                                sync: {
                                    target: 'banner-text',
                                    opacityDelayOffset: 1000,
                                },
                            }}
                        />
                    </Container>
                </section>
            )}
        </>
    );
};

export default WorksIndex;
