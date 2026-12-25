export type ThreadSource = {
    domain: string;
    href: string;
    icon: string;
    title: string;
    quotes: string[];
};

export type ThreadSegment = {
    text: string;
    sources?: ThreadSource[];
};

export type ThreadThought = {
    title: string;
    body: string;
};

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

export const searchQuery = 'thinking indicator chat UI response time';

export const searchedSources: ThreadSource[] = [nngroup, animationFrame, interactionToNextPaint];

export const thoughts: ThreadThought[] = [
    {
        title: 'Framing the question',
        body: 'They want a pattern for the wait itself, not the final answer. The useful part is what to show while the model works.'
    },
    {
        title: 'Checking response-time limits',
        body: 'People notice a delay after about a second and drift after ten, so several seconds of reasoning needs feedback that changes, not a spinner.'
    },
    {
        title: 'Planning the layout',
        body: 'Name each step as it happens, keep the reasoning one tap away, and fold it into a short summary once the answer starts. Motion runs on the frame loop, and the answer stays aria-busy until it settles.'
    }
];

export const answer: ThreadSegment[][] = [
    [
        {
            text: 'Show progress, not just activity.'
        },
        {
            text: 'People notice a delay after about a second and lose focus after ten',
            sources: [nngroup]
        },
        {
            text: 'So when a model thinks for longer than that, name each step as it happens.'
        }
    ],
    [
        {
            text: 'Keep the reasoning one tap away. Let the label follow the work in a single line, and leave a short summary like “Thought for 6s” once the answer starts, with the full trail behind it.'
        }
    ],
    [
        {
            text: 'Drive the motion from the browser’s frame loop so it stays smooth without blocking input',
            sources: [animationFrame, interactionToNextPaint]
        },
        {
            text: 'Mark the answer as busy until it settles so screen readers announce it once',
            sources: [ariaBusy]
        }
    ]
];
