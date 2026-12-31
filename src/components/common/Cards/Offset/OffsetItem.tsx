'use client';

import React, { Ref, useEffect, useMemo, useRef } from 'react';

import { useMeasure } from 'react-use';

import Columns from '@/components/common/Columns';
import Icon from '@/components/common/Icon';
import Heading, { BaseProps } from '@/components/common/Heading';
import Container from '@/components/common/Container';
import Button, { BaseAnchorProps } from '@/components/common/Button';
import OffsetItemMedia, { OffsetItemMediaProps } from '@/components/common/Cards/Offset/OffsetItemMedia';
import OffsetItemDescription, {
    OffsetItemDescriptionProps,
} from '@/components/common/Cards/Offset/OffsetItemDescription';

export type OffsetItemProps = {
    cardTallestHeight?: number;
    count?: string;
    title?: BaseProps['children'];
    description?: OffsetItemDescriptionProps[];
    link?: BaseAnchorProps;
} & Pick<OffsetItemMediaProps, 'media'>;

const OffsetItem = ({
    link,
    title,
    description,
    count,
    cardTallestHeight,
    media,
}: OffsetItemProps): React.ReactElement => {
    const cardItemRef = useRef(null);
    const [containerRef, { width: containerWidth, height: containerHeight }] = useMeasure();

    const cardDifference = useMemo(() => {
        let data = 0;

        if (cardTallestHeight && containerHeight > 0) {
            data = containerHeight - cardTallestHeight;
        }

        return data;
    }, [cardTallestHeight, containerHeight]);

    let style: React.CSSProperties | undefined = {};

    if (cardDifference < 2) {
        style = Object.assign(style, {
            minHeight: cardTallestHeight,
        });
    }

    useEffect(() => {
        const card: Element | null = cardItemRef?.current;

        if (!card) return;
        if (cardDifference === 0) return;

        const sibling: HTMLElement = (card as Element).nextSibling as HTMLElement;
        const parent = (card as Element).parentElement as HTMLElement;

        if (!sibling) {
            parent.style.marginBottom = `${cardDifference}px`;
        }

        if (sibling) {
            sibling.style.setProperty('--card-offset-height-difference', `${cardDifference}px`);
        }
    }, [cardDifference]);

    return (
        <Button
            cleanClassName
            ref={cardItemRef}
            as={link ? 'anchor' : undefined}
            className="card__item"
            {...(link as BaseAnchorProps)}
            {...(style ? { style } : {})}>
            <Container
                ref={containerRef as Ref<HTMLDivElement>}
                className="relative">
                <Columns
                    gutterY={{
                        xs: 3,
                        md: 0,
                    }}>
                    <Columns.Column
                        className="bg-porto-light max-md:order-last"
                        md={6}
                        lg={4}
                        offset={{ lg: 1 }}>
                        <div className="card__count">
                            <h3>{count}</h3>

                            <div>
                                <Icon.Arrow />
                            </div>
                        </div>

                        {title && <Heading className="heading heading--title card__heading">{title}</Heading>}

                        {description && description.length > 0 && (
                            <div className="mt-3 md:mt-5">
                                {description.map((item: OffsetItemDescriptionProps, i: number) => {
                                    return (
                                        <OffsetItemDescription
                                            key={i}
                                            title={item.title}>
                                            {item.children}
                                        </OffsetItemDescription>
                                    );
                                })}
                            </div>
                        )}
                    </Columns.Column>

                    <Columns.Column
                        md={6}
                        offset={{ lg: 1 }}
                        className="max-md:order-first">
                        <OffsetItemMedia
                            containerWidth={containerWidth}
                            media={media}
                        />
                    </Columns.Column>
                </Columns>
            </Container>
        </Button>
    );
};

export default OffsetItem;
