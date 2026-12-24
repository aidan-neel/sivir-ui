export const packageManagers = ['bun', 'npm', 'pnpm', 'yarn'] as const;

export type PackageManager = (typeof packageManagers)[number];

const run: Record<PackageManager, string> = {
    bun: 'bunx',
    npm: 'npx',
    pnpm: 'pnpm dlx',
    yarn: 'yarn dlx'
};

const add: Record<PackageManager, string> = {
    bun: 'bun add',
    npm: 'npm i',
    pnpm: 'pnpm add',
    yarn: 'yarn add'
};

/** The reader's choice, kept while they move between docs pages. */
export const packageManager = $state<{ current: PackageManager }>({
    current: 'bun'
});

export function runCommand(command: string): string {
    return `${run[packageManager.current]} ${command}`;
}

export function addCommand(packages: string): string {
    return `${add[packageManager.current]} ${packages}`;
}
