// 'use client';

import React from 'react';

import { PageIndexProps } from '@/libs/@types';

import Banner, { TextProps } from '@/components/common/Banner';
import Container from '@/components/common/Container';
import Columns from '@/components/common/Columns';
import Animation from '@/components/common/Animation';
import AboutProfile, { AboutProfileProps } from '@/components/pages/AboutIndex/AboutProfile';
import AboutCareer, { AboutCareerProps } from '@/components/pages/AboutIndex/AboutCareer';

export type AboutIndexProps = PageIndexProps<
    'aboutIndex',
    {
        banner?: Pick<TextProps, 'title' | 'children' | 'description'>;
        profile?: AboutProfileProps;
        careers?: AboutCareerProps['items'];
    }
>;

const AboutIndex = ({ entries }: AboutIndexProps): React.ReactElement => {
    return (
        <>
            {entries?.banner && (
                <Banner.Text
                    animation={{
                        id: 'banner-text',
                    }}
                    {...entries.banner}>
                    About
                </Banner.Text>
            )}

            {entries?.profile && (
                <Animation
                    type="fade-in"
                    options={{
                        sync: {
                            target: 'banner-text',
                            opacityDelayOffset: 1000,
                        },
                    }}>
                    <Container as="section">
                        <Columns className="justify-center">
                            <Columns.Column
                                lg={10}
                                xxl={8}>
                                <AboutProfile {...entries.profile} />
                            </Columns.Column>
                        </Columns>
                    </Container>
                </Animation>
            )}

            {entries?.careers && entries.careers.length > 0 && (
                <Container
                    as="section"
                    className="mt-10 mb-10">
                    <Columns className="justify-center">
                        <Columns.Column lg={10}>
                            <AboutCareer items={entries?.careers} />
                        </Columns.Column>
                    </Columns>
                </Container>
            )}
        </>
    );
};

export default AboutIndex;
