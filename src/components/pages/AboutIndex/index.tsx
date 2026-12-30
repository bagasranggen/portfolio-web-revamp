// 'use client';

import React from 'react';

import { PageIndexProps } from '@/libs/@types';
import { LIST_CAREER, TEXT_BANNER } from '@/libs/mock';

import Banner from '@/components/common/Banner';
import Container from '@/components/common/Container';
import Columns from '@/components/common/Columns';
import Animation from '@/components/common/Animation';
import AboutProfile, { AboutProfileProps } from '@/components/pages/AboutIndex/AboutProfile';
import AboutCareer from '@/components/pages/AboutIndex/AboutCareer';

export type AboutIndexProps = PageIndexProps<
    'aboutIndex',
    {
        profile: AboutProfileProps;
    }
>;

const AboutIndex = ({ entries }: AboutIndexProps): React.ReactElement => {
    return (
        <>
            <Banner.Text
                animation={{
                    id: 'banner-text',
                }}
                {...TEXT_BANNER}>
                About
            </Banner.Text>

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

            <Container
                as="section"
                className="mt-10 mb-10">
                <Columns className="justify-center">
                    <Columns.Column lg={10}>
                        <AboutCareer items={LIST_CAREER} />
                    </Columns.Column>
                </Columns>
            </Container>
        </>
    );
};

export default AboutIndex;
