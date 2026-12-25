import type { ThreadPart, ThreadSource, ThreadStep } from '@sivir-ui/svelte/blocks/thread';

const nngroup: ThreadSource = {
    domain: 'nngroup.com',
    href: 'https://www.nngroup.com/articles/response-times-3-important-limits/',
    icon: '/favicons/nngroup.com.png',
    title: 'Response Times: The 3 Important Limits',
    quotes: [
        "1.0 second is about the limit for the user's flow of thought to stay uninterrupted",
        "10 seconds is about the limit for keeping the user's attention focused on the dialogue."
    ]
};

const animationFrame: ThreadSource = {
    domain: 'developer.mozilla.org',
    href: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame',
    icon: '/favicons/developer.mozilla.org.png',
    title: 'Window: requestAnimationFrame() method',
    quotes: [
        'It requests the browser to call a user-supplied callback function before the next repaint.'
    ]
};

const interactionToNextPaint: ThreadSource = {
    domain: 'web.dev',
    href: 'https://web.dev/articles/optimize-inp',
    icon: '/favicons/web.dev.png',
    title: 'Optimize Interaction to Next Paint',
    quotes: [
        'The best general advice in optimizing event callbacks is to do as little work as possible in them.'
    ]
};

const ariaBusy: ThreadSource = {
    domain: 'developer.mozilla.org',
    href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy',
    icon: '/favicons/developer.mozilla.org.png',
    title: 'ARIA: aria-busy attribute',
    quotes: [
        'It helps assistive technologies understand that changes to the content are not yet complete, and that they may want to wait before informing users of the update.'
    ]
};

export const question = 'How should a chat UI show that a model is still thinking?';

export const duration = 8;

export const steps: ThreadStep[] = [
    {
        id: 'search',
        kind: 'search',
        query: 'thinking indicator response time',
        sources: [nngroup, animationFrame, interactionToNextPaint],
        status: 'complete'
    },
    {
        id: 'limits',
        kind: 'thought',
        title: 'Checking response-time limits',
        text: 'People notice a delay after about a second and drift after ten, so several seconds of reasoning needs feedback that changes, not a spinner.',
        status: 'complete'
    },
    {
        id: 'layout',
        kind: 'thought',
        title: 'Planning the layout',
        text: 'Name each step as it happens, keep the reasoning one tap away, and settle it into a short summary once the answer starts.',
        status: 'complete'
    }
];

export const answer: ThreadPart[][] = [
    [
        {
            text: 'Show progress, not just activity.'
        },
        {
            text: 'People notice a delay after about a second and lose focus after ten.',
            sources: [nngroup]
        },
        {
            text: 'So when a model thinks for longer than that, name each step as it happens.'
        }
    ],
    [
        {
            text: 'Keep the reasoning one tap away. Let the label follow the work in a single line, and leave a short summary like “Thought for 8s” once the answer starts, with the full trail behind it.'
        }
    ],
    [
        {
            text: 'Drive the motion from the browser’s frame loop so it stays smooth without blocking input.',
            sources: [animationFrame, interactionToNextPaint]
        },
        {
            text: 'Mark the answer as busy until it settles so screen readers announce it once.',
            sources: [ariaBusy]
        }
    ]
];
