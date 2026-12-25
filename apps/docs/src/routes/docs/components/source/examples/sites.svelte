<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';

    const sources = [
        {
            domain: 'nngroup.com',
            href: 'https://www.nngroup.com/articles/modal-nonmodal-dialog/',
            icon: '/favicons/nngroup.com.png'
        },
        {
            domain: 'w3.org',
            href: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
            icon: '/favicons/w3.org.png'
        },
        {
            domain: 'developer.mozilla.org',
            href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog',
            icon: '/favicons/developer.mozilla.org.png'
        }
    ];
</script>

<div class="flex flex-wrap gap-x-4 gap-y-1.5">
    {#each sources as source (source.href)}
        <Source.Root href={source.href}>
            <Source.Icon src={source.icon} />
            <Source.Label>{source.domain}</Source.Label>
        </Source.Root>
    {/each}
</div>
