<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';

    const sources = [
        {
            domain: 'nngroup.com',
            href: 'https://www.nngroup.com/articles/modal-nonmodal-dialog/',
            icon: '/favicons/nngroup.com.png',
            title: 'Modal & Nonmodal Dialogs: When (& When Not) to Use Them',
            quote: 'Modal dialogs interrupt users and demand an action.'
        },
        {
            domain: 'w3.org',
            href: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
            icon: '/favicons/w3.org.png',
            title: 'Dialog (Modal) Pattern',
            quote: 'Windows under a modal dialog are inert. That is, users cannot interact with content outside an active dialog window.'
        }
    ];
</script>

<p class="m-0 leading-body text-foreground">
    <Source.Root href={sources[0].href}>
        <Source.Claim>A modal dialog takes over until it is closed</Source.Claim>.
        {#each sources as source (source.href)}
            <Source.Icon src={source.icon} />
            {' '}
        {/each}
        <Source.Content>
            <Source.Pager />
            {#each sources as source (source.href)}
                <Source.Item href={source.href}>
                    <Source.Icon src={source.icon} />
                    <Source.Label>{source.domain}</Source.Label>
                    <Source.Title>{source.title}</Source.Title>
                    <Source.Quote>{source.quote}</Source.Quote>
                </Source.Item>
            {/each}
        </Source.Content>
    </Source.Root>
</p>
