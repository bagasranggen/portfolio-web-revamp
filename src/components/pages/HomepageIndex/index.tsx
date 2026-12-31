import React from 'react';

import { PageIndexProps } from '@/libs/@types';

import Cards, { OffsetProps } from '@/components/common/Cards';
import Container from '@/components/common/Container';
import Banner, { HomepageProps } from '@/components/common/Banner';
import Button from '@/components/common/Button';

export type HomepageIndexProps = PageIndexProps<
    'homepageIndex',
    {
        banner?: HomepageProps;
        portfolios?: OffsetProps['items'];
    }
>;

const HomepageIndex = ({ entries }: HomepageIndexProps): React.ReactElement => {
    return (
        <>
            {entries?.banner && <Banner.Homepage {...entries.banner} />}

            {entries?.portfolios && entries.portfolios.length > 0 && (
                <section className="relative z-10 bg-porto-light py-15">
                    <Cards.Offset
                        // wrapper={{
                        //     as: 'section',
                        //     className: 'relative z-10 bg-porto-light py-15',
                        // }}
                        items={entries.portfolios}
                    />

                    <Container className="mt-18 text-center relative z-20">
                        <Button.Block
                            as="anchor"
                            href="/works">
                            View All Works
                        </Button.Block>
                    </Container>
                </section>
            )}
        </>
    );
};

export default HomepageIndex;
