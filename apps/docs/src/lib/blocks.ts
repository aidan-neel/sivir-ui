export type Block = {
    slug: string;
    title: string;
    description: string;
};

export const blocks: Block[] = [
    {
        slug: 'login',
        title: 'Login',
        description:
            'A sign-in page with Google and GitHub, email and password, field errors, and a pending state.'
    },
    {
        slug: 'thread',
        title: 'Thread',
        description:
            'A question, a live reasoning trace that searches and reads sources, and a streamed answer whose claims link to the passages behind them.'
    },
    {
        slug: 'agent',
        title: 'Agent',
        description:
            'A coding agent’s run: its plan, each search, read, edit and command as it happens, a streamed report, and the files it changed.'
    }
];

export function findBlock(slug: string): Block | undefined {
    return blocks.find((block) => block.slug === slug);
}
