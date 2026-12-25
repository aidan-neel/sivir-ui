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
    }
];

/** Listed and served only by the dev server until they ship through the CLI. */
export const draftBlocks: Block[] = [
    {
        slug: 'thread',
        title: 'Thread',
        description:
            'A question, a live reasoning trace that searches and reads sources, and a streamed answer with inline citations.'
    },
    {
        slug: 'agent',
        title: 'Agent',
        description:
            'A coding agent that thinks, reads the code, edits a file, reruns failing tests until they pass, and reports what changed.'
    }
];

export function findBlock(slug: string): Block | undefined {
    return blocks.find((block) => block.slug === slug);
}
