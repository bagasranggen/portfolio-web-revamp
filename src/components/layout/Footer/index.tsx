'use client';

import React from 'react';

import { joinArrayString } from '@/libs/utils';

import { useHistoryStateContext } from '@/store/context';

import Container from '@/components/common/Container';
import Marquee from '@/components/common/Marquee';
import List, { SocialProps } from '@/components/common/List';
import Animation from '@/components/common/Animation';

export type FooterProps = {
    social?: SocialProps['items'];
};

const Footer = ({ social = [] }: FooterProps): React.ReactElement => {
    const year = new Date().getFullYear();
    const { routeLength } = useHistoryStateContext();

    const hasSocial = social && social.length > 0;

    const copyrightClass = joinArrayString(['text-center', hasSocial && 'mt-2', !hasSocial && 'pt-8']);

    return (
        <Animation
            type="fade-in"
            trigger={routeLength}>
            <footer className="footer">
                {social && social.length > 0 && (
                    <Container className="footer__container">
                        <List.Social
                            as="ul"
                            className="list-inline-spacing-2 footer__list"
                            items={social}
                        />
                    </Container>
                )}

                <Container className={copyrightClass}>
                    <p className="footer__copyright">&copy; {year} | Bagas Ranggen</p>
                </Container>

                <Marquee
                    type="divider"
                    className="mt-4">
                    Get In Contact
                </Marquee>
            </footer>
        </Animation>
    );
};

export default Footer;
