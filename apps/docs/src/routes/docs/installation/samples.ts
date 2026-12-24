import type { PackageManager } from '#lib/package-manager.svelte.js';

// The code samples live outside the page because Vite's dev dependency scan reads every
// `<script>` in a .svelte file, including ones inside strings, and fails on the `$lib` import.
export const commands = {
    bun: {
        create: 'bunx sv create my-app',
        tailwind: 'cd my-app && bunx sv add tailwindcss',
        install: 'bun add @sivir-ui/svelte',
        init: 'bunx @sivir-ui/svelte init -y',
        add: 'bunx @sivir-ui/svelte add button',
        list: 'bunx @sivir-ui/svelte list',
        theme: 'bunx @sivir-ui/svelte add theme raven'
    },
    npm: {
        create: 'npx sv create my-app',
        tailwind: 'cd my-app && npx sv add tailwindcss',
        install: 'npm i @sivir-ui/svelte',
        init: 'npx @sivir-ui/svelte init -y',
        add: 'npx @sivir-ui/svelte add button',
        list: 'npx @sivir-ui/svelte list',
        theme: 'npx @sivir-ui/svelte add theme raven'
    },
    pnpm: {
        create: 'pnpm dlx sv create my-app',
        tailwind: 'cd my-app && pnpm dlx sv add tailwindcss',
        install: 'pnpm add @sivir-ui/svelte',
        init: 'pnpm dlx @sivir-ui/svelte init -y',
        add: 'pnpm dlx @sivir-ui/svelte add button',
        list: 'pnpm dlx @sivir-ui/svelte list',
        theme: 'pnpm dlx @sivir-ui/svelte add theme raven'
    },
    yarn: {
        create: 'yarn dlx sv create my-app',
        tailwind: 'cd my-app && yarn dlx sv add tailwindcss',
        install: 'yarn add @sivir-ui/svelte',
        init: 'yarn dlx @sivir-ui/svelte init -y',
        add: 'yarn dlx @sivir-ui/svelte add button',
        list: 'yarn dlx @sivir-ui/svelte list',
        theme: 'yarn dlx @sivir-ui/svelte add theme raven'
    }
} satisfies Record<PackageManager, Record<string, string>>;

export const packageCss = `@import '@sivir-ui/svelte/ui.css';`;

export const packageUse = `<script>
  import { Button } from '@sivir-ui/svelte';
</script>

<Button>Get started</Button>`;

export const cliCss = `/* src/routes/layout.css */
@import '../lib/sivir/ui.css';`;

export const cliUse = `<script>
  import { Button } from '$lib/sivir/components/button';
</script>

<Button>Get started</Button>`;
