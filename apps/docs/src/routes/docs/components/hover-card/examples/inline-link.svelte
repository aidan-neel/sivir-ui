<script lang="ts">
    import * as HoverCard from '@sivir-ui/svelte/components/hover-card';
</script>

<div class="max-w-sm text-sm text-foreground-muted">
    Release notes are tracked in the
    <HoverCard.Root>
        <HoverCard.Trigger href="#changelog">changelog</HoverCard.Trigger>
        <HoverCard.Content>
            <HoverCard.Title>Changelog</HoverCard.Title>
            <HoverCard.Description>
                Every release, grouped by version, with breaking changes listed first.
            </HoverCard.Description>
        </HoverCard.Content>
    </HoverCard.Root>
    and published with each tag.
</div>
