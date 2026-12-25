<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { type ChangelogRelease, releaseContents, releaseTitle } from '#lib/changelog.js';
    import ReleaseNotes from './release-notes.svelte';

    let {
        release,
        filter
    }: {
        release: ChangelogRelease;
        /** Shows one type of change in full. */
        filter?: { type: string; empty: string };
    } = $props();

    const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
    const linkClass =
        'rounded-[var(--radius-sm)] text-foreground-muted underline decoration-border-strong underline-offset-4 outline-none transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)]';

    const contents = $derived(releaseContents(release));
    const groups = $derived(
        filter ? release.groups.filter((group) => group.type === filter.type) : release.groups
    );
</script>

<article
    id={release.id}
    aria-labelledby={`${release.id}-title`}
    class="grid scroll-mt-7 gap-x-8 gap-y-5 md:grid-cols-[136px_minmax(0,1fr)]"
>
    <div class="flex flex-col gap-1 self-start text-[14px] leading-[22px] md:sticky md:top-7">
        <Typography.H2 id={`${release.id}-title`} class="docs-section-heading m-0">
            {releaseTitle(release)}
        </Typography.H2>
        <p class="m-0 text-foreground-muted">
            {#if release.publishedAt}
                <time datetime={release.publishedAt}>
                    {dateFormat.format(new Date(release.publishedAt))}
                </time>
            {:else}
                Not on npm yet
            {/if}
        </p>
        {#if contents}
            <p class="m-0 text-foreground-muted">{contents}</p>
        {/if}
        {#if release.agentNotes.length}
            <p class="m-0 flex flex-wrap gap-x-2 text-foreground-muted">
                Agent notes
                {#each release.agentNotes as version (version)}
                    <a href={`/changelog/${version}/llm.md`} data-sveltekit-reload class={linkClass}
                        >{version}</a
                    >
                {/each}
            </p>
        {/if}
    </div>

    <div class="flex min-w-0 flex-col gap-7 md:pt-0.5">
        {#each groups as group (group.type)}
            <ReleaseNotes {group} releaseId={release.id} showAll={filter !== undefined} />
        {:else}
            <p class="m-0 text-[14px] leading-[22px] text-foreground-muted">{filter?.empty}</p>
        {/each}
    </div>
</article>
