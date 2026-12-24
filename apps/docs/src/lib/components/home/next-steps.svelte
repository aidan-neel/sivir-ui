<script lang="ts">
    import ArrowRight from '@lucide/svelte/icons/arrow-right';
    import { resolve } from '$app/paths';

    const steps = [
        {
            title: 'Restyle all of it',
            description: 'Color, radius, type and motion live in one token sheet.',
            action: 'Open Studio',
            href: resolve('/studio')
        },
        {
            title: 'Hand it to an agent',
            description: 'The Sivir skill covers which component to pick and how to compose it.',
            action: 'Install the skill',
            href: resolve('/docs/skill')
        },
        {
            title: 'Skip the copying',
            description: 'Import from npm and take upgrades with a version bump.',
            action: 'Use the package',
            href: resolve('/docs/installation')
        }
    ];
</script>

<section aria-label="Next steps">
    <ul class="m-0 list-none p-0">
        {#each steps as step (step.title)}
            <li
                class="grid gap-x-8 gap-y-1.5 border-t border-border py-6 lg:min-h-[84px] lg:grid-cols-[minmax(0,432px)_minmax(0,1fr)_auto] lg:items-center"
            >
                <h2
                    class="m-0 text-[20px] leading-[1.3] [font-weight:500] tracking-[-0.015em] text-foreground"
                >
                    {step.title}
                </h2>
                <p
                    class="m-0 text-[16px] leading-[1.5] [font-weight:400] text-pretty text-foreground-muted"
                >
                    {step.description}
                </p>
                <a
                    href={step.href}
                    class="group mt-1.5 inline-flex min-h-[32px] items-center gap-[7px] justify-self-start rounded-[var(--radius-md)] text-[15px] [font-weight:500] text-foreground no-underline outline-none focus-visible:shadow-[var(--focus-ring)] lg:mt-0"
                >
                    {step.action}
                    <ArrowRight
                        size={15}
                        aria-hidden="true"
                        class="transition-[translate] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                </a>
            </li>
        {/each}
    </ul>
</section>
