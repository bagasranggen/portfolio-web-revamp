import { AnimationElementProps } from '@/libs/@types';
import { getAnimationElementOrder } from '@/libs/utils';

import { splitText, stagger, createTimeline, animate, onScroll, AnimationParams } from 'animejs';

import { fadeAnimation } from '@/components/common/Animation/elements/Fade';

export type BannerHomepageProps = AnimationElementProps & Pick<AnimationParams, 'id'>;

export const BannerHomepage = ({ target, id }: BannerHomepageProps) => {
    const animationInitClassName = 'animation--init';
    const media = getAnimationElementOrder({ target, order: 1 });
    const heading = getAnimationElementOrder({ target, order: 2 });
    const label = getAnimationElementOrder({ target, order: 3 });
    const description = getAnimationElementOrder({ target, order: 4 });

    if (!heading) return;

    const { chars } = splitText(heading, { chars: true });

    heading.classList.remove(animationInitClassName);

    let charsLabel = undefined;

    if (label) {
        const { chars } = splitText(label, { chars: true });

        label.classList.remove(animationInitClassName);

        charsLabel = chars;
    }

    const tl = createTimeline({
        ...(id ? { id } : {}),
        defaults: { ease: 'inOut(3)', duration: 450 },
    });

    if (media) {
        tl.add(media, {
            keyframes: [{ clipPath: 'inset(0% 75% 0% 25%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
            duration: 1200,
        });
    }

    tl.add([chars, charsLabel], fadeAnimation({ opacityDelay: stagger(20, { from: 'random' }) }), '<<+=200');

    if (description) {
        description.classList.remove(animationInitClassName);

        tl.add(description, fadeAnimation({ clearTarget: description, clearStyle: true }), '-=700');
    }

    // Scroll Animation
    animate(target, {
        y: {
            from: 0,
            to: 400,
        },
        autoplay: onScroll({
            target,
            enter: 'bottom bottom',
            leave: 'bottom bottom+=100vh',
            sync: true,
            // debug: true,
        }),
    });

    return tl;
};
