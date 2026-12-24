<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import Logo from '#lib/components/logo.svelte';
    import { resolve } from '$app/paths';

    let { class: className }: { class?: string } = $props();

    const repository = 'https://github.com/aidan-neel/sivir-ui';
    const links = [
        {
            label: 'Docs',
            href: resolve('/docs/introduction')
        },
        {
            label: 'Studio',
            href: resolve('/studio')
        },
        {
            label: 'Changelog',
            href: resolve('/docs/changelog')
        },
        {
            label: 'GitHub',
            href: repository
        },
        {
            label: 'MIT license',
            href: `${repository}/blob/main/LICENSE`
        }
    ];
</script>

<footer
    class={cn(
        className,
        'flex flex-col gap-5 pt-8 pb-10 sm:flex-row sm:items-center sm:justify-between'
    )}
>
    <Logo />
    <nav aria-label="Footer">
        <ul class="m-0 flex list-none flex-wrap gap-x-[26px] gap-y-2 p-0">
            {#each links as link (link.label)}
                <li>
                    <a
                        href={link.href}
                        class="rounded-[var(--radius-sm)] text-[14px] text-foreground-muted no-underline outline-none transition-colors [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] motion-reduce:transition-none"
                    >
                        {link.label}
                    </a>
                </li>
            {/each}
        </ul>
    </nav>
</footer>
