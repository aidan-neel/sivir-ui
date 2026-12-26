<script lang="ts">
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import { type TokenEntry, type TokenSample, tokenGroups } from '#lib/token-reference.js';

    let {
        values
    }: {
        values: Record<string, { light: string; dark: string }>;
    } = $props();

    const headClass =
        'pb-1.5 text-left text-[13px] [font-weight:400] text-foreground-muted not-first:ps-4';
    const cellClass = 'py-2 align-middle not-first:ps-4';
    const valueClass = 'whitespace-nowrap text-[13px] tabular-nums text-foreground-muted';

    let group = $state(tokenGroups[0].id);

    function value(token: TokenEntry, mode: 'light' | 'dark' = 'light') {
        return values[token.name]?.[mode] || token.fallback || '';
    }

    function colorOf(text: string) {
        const [color, opacity] = text.split(' at ');

        return opacity ? `color-mix(in srgb, ${color} ${opacity}, transparent)` : color;
    }
</script>

{#snippet swatch(text: string)}
    <span class="flex items-center gap-2 {valueClass}">
        <span
            aria-hidden="true"
            class="size-5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--color-foreground)_14%,transparent)]"
            style:background-color={colorOf(text)}
        ></span>
        <span class="max-sm:sr-only">{text}</span>
    </span>
{/snippet}

{#snippet sample(kind: TokenSample, token: TokenEntry)}
    {#if kind === 'shadow'}
        <span
            data-theme-stage="legacy"
            class="-my-1 inline-block rounded-[10px] bg-background p-4 align-middle"
        >
            <span
                aria-hidden="true"
                class="block h-9 w-24 rounded-[8px] bg-card"
                style:box-shadow={`var(${token.name})`}
            ></span>
        </span>
    {:else}
        <span class={valueClass}>{value(token)}</span>
    {/if}
{/snippet}

<Tabs.Root bind:value={group}>
    <div
        role="group"
        aria-label="Token group"
        class="overflow-x-auto border-b border-border [scrollbar-width:none]"
    >
        <Tabs.List class="-mb-px w-max">
            {#each tokenGroups as option (option.id)}
                <Tabs.Trigger value={option.id}>{option.label}</Tabs.Trigger>
            {/each}
        </Tabs.List>
    </div>
    {#each tokenGroups as option (option.id)}
        <Tabs.Content value={option.id} class="pt-5">
            <table class="w-full border-collapse text-[14px] leading-5">
                <thead>
                    <tr>
                        <th scope="col" class={headClass}>Token</th>
                        <th scope="col" class={[headClass, 'max-sm:sr-only']}>Used for</th>
                        {#if option.sample === 'color'}
                            <th scope="col" class={headClass}>Light</th>
                            <th scope="col" class={headClass}>Dark</th>
                        {:else}
                            <th scope="col" class={headClass}>Default</th>
                        {/if}
                    </tr>
                </thead>
                <tbody>
                    {#each option.tokens as token (token.name)}
                        <tr>
                            <th scope="row" class={[cellClass, 'text-left [font-weight:400]']}>
                                <code
                                    class="font-mono text-[13px] whitespace-nowrap text-foreground"
                                    >{token.name}</code
                                >
                                <span
                                    aria-hidden="true"
                                    class="block text-[13px] text-foreground-muted sm:hidden"
                                    >{token.use}</span
                                >
                            </th>
                            <td class={[cellClass, 'text-foreground-muted max-sm:sr-only']}>
                                {token.use}
                            </td>
                            {#if option.sample === 'color'}
                                <td class={cellClass}>{@render swatch(value(token))}</td>
                                <td class={cellClass}>{@render swatch(value(token, 'dark'))}</td>
                            {:else}
                                <td class={cellClass}>{@render sample(option.sample, token)}</td>
                            {/if}
                        </tr>
                    {/each}
                </tbody>
            </table>
        </Tabs.Content>
    {/each}
</Tabs.Root>
