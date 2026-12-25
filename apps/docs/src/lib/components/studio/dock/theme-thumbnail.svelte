<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import type { Theme } from '@sivir-ui/svelte/themes/theme';
    import { thumbnailScope } from '#lib/studio/chrome-theme.js';

    let {
        theme,
        selected,
        onSelect
    }: {
        theme: Theme;
        selected: boolean;
        onSelect: () => void;
    } = $props();
</script>

<div class="group relative flex min-w-[97px] flex-1 flex-col gap-1.5">
    <div
        inert
        class={[
            'relative h-[76px] overflow-hidden rounded-[10px] transition-shadow duration-100',
            selected
                ? 'shadow-[0_0_0_2px_var(--color-background),0_0_0_4px_var(--color-foreground)]'
                : 'shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_10%,transparent)] group-hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_26%,transparent)]'
        ]}
    >
        <div
            class={[
                thumbnailScope(theme.slug),
                'absolute top-0 left-0 h-[250%] w-[250%] origin-top-left scale-40 overflow-hidden bg-background p-4 font-sans text-foreground'
            ]}
        >
            <Card.Root>
                <Card.Header>
                    <Card.Title>Create an account</Card.Title>
                </Card.Header>
                <Card.Content class="grid grid-cols-2 gap-2">
                    <Button variant="outline">GitHub</Button>
                    <Button variant="outline">Google</Button>
                </Card.Content>
                <Card.Footer>
                    <Button class="w-full">Create account</Button>
                </Card.Footer>
            </Card.Root>
        </div>
    </div>
    <span
        class={['truncate px-0.5 font-medium', selected ? 'text-foreground' : 'text-foreground/75']}
    >
        {theme.name}
    </span>
    <button
        type="button"
        aria-label={`Use ${theme.name}`}
        aria-pressed={selected}
        class="absolute inset-0 cursor-[var(--ui-cursor-interactive)] rounded-[10px] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
        onclick={onSelect}
    ></button>
</div>
